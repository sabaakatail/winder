package com.matchme.services;

import com.matchme.entities.Connection;
import com.matchme.entities.Profile;
import com.matchme.enums.ConnectionStatus;
import com.matchme.exceptions.ConnectionAlreadyExistsException;
import com.matchme.exceptions.ResourceNotFoundException;
import com.matchme.repositories.ConnectionRepository;
import com.matchme.repositories.ProfileRepository;
import jakarta.transaction.Transactional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;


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

}
