package com.matchme.services;

import com.matchme.dto.ChatDTO;
import com.matchme.dto.MessageDTO;
import com.matchme.entities.Chat;
import com.matchme.entities.Connection;
import com.matchme.entities.Message;
import com.matchme.enums.ConnectionStatus;
import com.matchme.exceptions.InvalidRequestException;
import com.matchme.repositories.ChatRepository;
import com.matchme.repositories.ConnectionRepository;
import com.matchme.repositories.MessageRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;


@Service
public class ChatService {
    private static final Logger logger = LoggerFactory.getLogger(ChatService.class);
    private final ChatRepository chatRepository;
    private final ConnectionRepository connectionRepository;
    private static final int PAGE_SIZE = 20;
    private final MessageRepository messageRepository;


    public ChatService(ChatRepository chatRepository, ConnectionRepository connectionRepository, MessageRepository messageRepository) {
        this.chatRepository = chatRepository;
        this.connectionRepository = connectionRepository;
        this.messageRepository = messageRepository;
    }

    @Transactional
    public ChatDTO findOrCreateChatAndGetHistory(Long connectionId, Long currentUserId) {
        // Find or create a Chat
        Chat chat = findOrCreateChat(connectionId, currentUserId);
        updateLastReadAt(currentUserId, chat);
        // Create a pageable object to get the first page of messages
        Pageable pageable = PageRequest.of(0, PAGE_SIZE);
        // Fetch the paginated messages
        Page<Message> messagePage = messageRepository.findByChatIdOrderByCreatedAtDesc(chat.getId(), pageable);
        logger.info("Fetched {} messages for chat {} for user {}",
                messagePage.getNumberOfElements(), chat.getId(), currentUserId);
        // Convert the Message entities into MessageDTOs
        List<MessageDTO> messages = messagePage.getContent().stream()
                .map(MessageDTO::fromEntity)
                .collect(Collectors.toList());
        // Determine the other user's ID
        Long otherUserId = chat.getUser1Id().equals(currentUserId)
                ? chat.getUser2Id()
                : chat.getUser1Id();

        return new ChatDTO(chat.getId(), otherUserId, chat.getLastMessageAt(), messages);
    }

    // Helper method to safely find or create a chat
    private Chat findOrCreateChat(Long connectionId, Long currentUserId) {
        // Find the connection ONLY if it is ACCEPTED
        Connection connection = connectionRepository.findByIdAndStatus(connectionId, ConnectionStatus.ACCEPTED)
                .orElseThrow(() -> new InvalidRequestException("Chat requires an active connection!"));
        verifyUser(connection, currentUserId);
        return chatRepository.findByConnectionId(connectionId)
                .orElseGet(() -> createChat(connection));
    }

    // Helper function to check if the user is part of the connection
    private void verifyUser(Connection connection, Long currentUserId) {
        if (!currentUserId.equals(connection.getRequester().getId()) &&
            !currentUserId.equals(connection.getRecipient().getId())) {
            throw new AccessDeniedException("You do not have permission to access it");
        }
    }

    // Helper function to safely create a Chat
    private Chat createChat(Connection connection) {
        try {
            Long user1Id = connection.getRequester().getId();
            Long user2Id = connection.getRecipient().getId();

            Chat newChat = new Chat();
            newChat.setConnectionId(connection.getId());
            newChat.setUser1Id(Math.min(user1Id, user2Id));
            newChat.setUser2Id(Math.max(user1Id, user2Id));
            // Set a default value to avoid null
            newChat.setLastMessageAt(LocalDateTime.now());
            return chatRepository.save(newChat);
        } catch (DataIntegrityViolationException e) {
            logger.warn("Race condition handled while creating chat for connection {}", connection.getId(), e);
            // If another thread created it first, fetch it instead
            return chatRepository.findByConnectionId(connection.getId())
                    .orElseThrow(() -> e);
        }
    }

    // Helper function to update last read at
    private void updateLastReadAt(Long currentUserId, Chat chat) {
        if (currentUserId.equals(chat.getUser1Id())) {
            chat.setUser1LastReadAt(LocalDateTime.now());
        } else {
            chat.setUser2LastReadAt(LocalDateTime.now());
        }
    }
}
