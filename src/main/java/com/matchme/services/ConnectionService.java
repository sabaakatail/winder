package com.matchme.services;

import com.matchme.entities.Connection;
import com.matchme.entities.Profile;
import com.matchme.enums.ConnectionStatus;
import com.matchme.exceptions.ConnectionAlreadyExistsException;
import com.matchme.exceptions.InvalidRequestException;
import com.matchme.exceptions.ResourceNotFoundException;
import com.matchme.repositories.ConnectionRepository;
import com.matchme.repositories.ProfileRepository;
import jakarta.transaction.Transactional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class ConnectionService {
    private static final Logger logger = LoggerFactory.getLogger(ConnectionService.class);

    private final ProfileRepository profileRepository;
    private final ConnectionRepository connectionRepository;

    public ConnectionService(ProfileRepository profileRepository, ConnectionRepository connectionRepository) {
        this.profileRepository = profileRepository;
        this.connectionRepository = connectionRepository;
    }

    @Transactional
    public Connection requestConnection(Long requesterId, Long recipientId) {
        // Check if a connection already exists to prevent duplicates
        if (connectionRepository.existsByRequesterIdAndRecipientId(requesterId, recipientId)) {
            logger.warn("Duplicate connection request from user {} to user {}", requesterId, recipientId);
            throw new ConnectionAlreadyExistsException("A connection request already exists!");
        }
        Profile requester = profileRepository.findById(requesterId)
                .orElseThrow(() -> new ResourceNotFoundException("Requester not found with ID: " + requesterId));
        Profile recipient = profileRepository.findById(recipientId)
                .orElseThrow(() -> new ResourceNotFoundException("Recipient not found with ID: " + recipientId));

        Connection connection = new Connection();
        connection.setRequester(requester);
        connection.setRecipient(recipient);
        connection.setStatus(ConnectionStatus.PENDING);

        logger.info("User {} requested connection with user {}", requesterId, recipientId);
        return connectionRepository.save(connection);
    }

    public List<Long> getConnections(Long requesterId) {
        return connectionRepository.findConnectedUserIds(requesterId);
    }

    @Transactional
    public Connection acceptConnection(Long connectionId, Long recipientId) {
        Connection connection = getPendingConnectionForRecipient(connectionId, recipientId);
        connection.setStatus(ConnectionStatus.ACCEPTED);
        logger.info("User {} accepted connection with user {}", recipientId, connection.getRequester().getId());
        return connectionRepository.save(connection);
    }

    @Transactional
    public void rejectConnection(Long connectionId, Long recipientId) {
        Connection connection = getPendingConnectionForRecipient(connectionId, recipientId);
        connection.setStatus(ConnectionStatus.REJECTED);
        connectionRepository.save(connection);
        logger.info("User {} rejected connection request from user {}", recipientId, connection.getRequester().getId());
    }

    // Helper function to get pending connection and validate connection status
    private Connection getPendingConnectionForRecipient(Long connectionId, Long recipientId) {
        // Find the connection request
        Connection connection = connectionRepository.findByIdAndRecipient_Id(connectionId, recipientId)
                .orElseThrow(() -> new ResourceNotFoundException("Connection not found with ID: " + connectionId));
        // Validate the current status, only act on a PENDING request
        if (connection.getStatus() != ConnectionStatus.PENDING) {
            throw new InvalidRequestException("This request has already been processed!");
        }
        return connection;
    }

    public void disconnect(Long userId, Long targetUserId) {
        if (userId.equals(targetUserId)) {
            throw new InvalidRequestException("Cannot disconnect from yourself!");
        }
        Connection connection = connectionRepository.findAcceptedConnectionBetweenUsers(userId, targetUserId)
                .orElseThrow(() -> new ResourceNotFoundException("No active connection between user: " + userId + " and user: " + targetUserId));
        connection.setStatus(ConnectionStatus.DISCONNECTED);
        connectionRepository.save(connection);
        logger.info("User {} disconnected with user {}", userId, targetUserId);
    }

}
