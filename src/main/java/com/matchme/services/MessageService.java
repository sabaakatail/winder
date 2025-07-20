package com.matchme.services;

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
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
public class MessageService {
    private static final Logger logger = LoggerFactory.getLogger(MessageService.class);
    
    private final MessageRepository messageRepository;
    private final ChatRepository chatRepository;
    private final ConnectionRepository connectionRepository;
    private final SimpMessagingTemplate messagingTemplate;

    public MessageService(MessageRepository messageRepository, 
                         ChatRepository chatRepository,
                         ConnectionRepository connectionRepository,
                         SimpMessagingTemplate messagingTemplate) {
        this.messageRepository = messageRepository;
        this.chatRepository = chatRepository;
        this.connectionRepository = connectionRepository;
        this.messagingTemplate = messagingTemplate;
    }

    @Transactional
    public MessageDTO sendMessageByConnection(Long connectionId, String content, Long currentUserId) {
        // 1. Validate connection exists and is active
        Connection connection = connectionRepository.findByIdAndStatus(connectionId, ConnectionStatus.ACCEPTED)
                .orElseThrow(() -> new InvalidRequestException("Active connection not found"));
        
        // 2. Verify user is part of this connection
        if (!currentUserId.equals(connection.getRequester().getId()) && !currentUserId.equals(connection.getRecipient().getId())) {
            throw new AccessDeniedException("You do not have permission to use this connection");
        }
        
        // 3. Get or create chat for this connection
        Chat chat = chatRepository.findByConnectionId(connectionId)
                .orElseGet(() -> createChatForConnection(connection));
        
        // 4. Create and save the message
        Message message = new Message();
        message.setChatId(chat.getId());
        message.setSenderId(currentUserId);
        message.setContent(content);
        message = messageRepository.save(message);
        
        // 5. Update chat's lastMessageAt timestamp
        chat.setLastMessageAt(LocalDateTime.now());
        chatRepository.save(chat);
        
        // 6. Create DTO for response and broadcast
        MessageDTO messageDTO = MessageDTO.fromEntity(message);
        
        // 7. Broadcast message to both users in the chat
        broadcastMessageToChat(chat, messageDTO);
        
        logger.info("Message sent from user {} via connection {}", currentUserId, connectionId);
        return messageDTO;
    }

    private void broadcastMessageToChat(Chat chat, MessageDTO messageDTO) {
        // Send to both users in the chat using their user IDs
        String chatTopic = "/topic/chat/" + chat.getId();
        messagingTemplate.convertAndSend(chatTopic, messageDTO);
        
        // Also send individual notifications
        messagingTemplate.convertAndSendToUser(
            chat.getUser1Id().toString(), 
            "/queue/messages", 
            messageDTO
        );
        messagingTemplate.convertAndSendToUser(
            chat.getUser2Id().toString(), 
            "/queue/messages", 
            messageDTO
        );
    }

    private Chat createChatForConnection(Connection connection) {
        Chat chat = new Chat();
        chat.setConnectionId(connection.getId());
        chat.setUser1Id(connection.getRequester().getId());
        chat.setUser2Id(connection.getRecipient().getId());
        return chatRepository.save(chat);
    }
}
