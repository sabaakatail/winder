package com.matchme.controllers;

import com.matchme.dto.SendMessageRequest;
import com.matchme.services.CustomUserDetails;
import com.matchme.services.MessageService;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;

@Controller
public class WebSocketController {
    
    private final MessageService messageService;

    public WebSocketController(MessageService messageService) {
        this.messageService = messageService;
    }

    @MessageMapping("/chat/{connectionId}/send")
    public void sendMessage(@DestinationVariable Long connectionId, 
                           @Payload SendMessageRequest request,
                           @AuthenticationPrincipal CustomUserDetails user) {
        Long currentUserId = user.getId();
        messageService.sendMessageByConnection(connectionId, request.content(), currentUserId);
    }
}
