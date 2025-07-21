package com.matchme.listeners;

import com.matchme.dto.PresenceEventDTO;
import com.matchme.services.PresenceService;
import com.matchme.utils.PresenceUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

@Component
public class PresenceEventListener {
    private static final Logger logger = LoggerFactory.getLogger(PresenceEventListener.class);
    private final PresenceService presenceService;
    private final SimpMessagingTemplate messagingTemplate;
    private final PresenceUtil presenceUtil;

    public PresenceEventListener(PresenceService presenceService, SimpMessagingTemplate messagingTemplate, PresenceUtil presenceUtil) {
        this.presenceService = presenceService;
        this.messagingTemplate = messagingTemplate;
        this.presenceUtil = presenceUtil;
    }

    @EventListener
    public void handleSessionConnect(SessionConnectEvent event) {
        StompHeaderAccessor accessor = StompHeaderAccessor.wrap(event.getMessage());
        String sessionId = accessor.getSessionId();
        Long userId = presenceUtil.extractUserId(accessor);
        logger.info("Session {} connected for user {}.", sessionId, userId);
        // Check if the user was already online
        boolean wasAlreadyOnline = presenceService.isUserOnline(userId);
        presenceService.userConnected(userId, sessionId);

        // Avoid sending redundant ONLINE events for users who are already online on another device
        if (!wasAlreadyOnline) {
            logger.info("User {} is now online. Broadcasting presence update.", userId);
            messagingTemplate.convertAndSend("/topic/presence", new PresenceEventDTO("USER_ONLINE", userId));
        }
    }

    @EventListener
    public void handleSessionDisconnect(SessionDisconnectEvent event) {
        StompHeaderAccessor accessor = StompHeaderAccessor.wrap(event.getMessage());
        String sessionId = accessor.getSessionId();
        Long userId = presenceUtil.extractUserId(accessor);

        logger.info("Session {} disconnected for user {}.", sessionId, userId);
        presenceService.userDisconnected(userId, sessionId);
        // Only broadcast USER_OFFLINE if this was the user's last active session
        if (!presenceService.isUserOnline(userId)) {
            logger.info("User {} is now offline. Broadcasting presence update.", userId);
            messagingTemplate.convertAndSend("/topic/presence", new PresenceEventDTO("USER_OFFLINE", userId));
        }
    }
}
