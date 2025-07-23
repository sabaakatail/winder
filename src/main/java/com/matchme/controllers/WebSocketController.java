package com.matchme.controllers;

import com.matchme.dto.SendMessageRequest;
import com.matchme.exceptions.InvalidRequestException;
import com.matchme.services.CustomUserDetails;
import com.matchme.services.MessageService;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.Valid;
import jakarta.validation.Validator;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Controller;

import java.security.Principal;
import java.util.Set;
import java.util.stream.Collectors;

@Controller
public class WebSocketController {
    
    private final MessageService messageService;
    private final Validator validator;
    public WebSocketController(MessageService messageService, Validator validator) {
        this.messageService = messageService;
        this.validator = validator;
    }

    @MessageMapping("/chat/{chatId}/send")
    public void sendMessage(@DestinationVariable Long chatId,
                           @Payload @Valid SendMessageRequest request,
                           Principal principal) {
        System.out.println("WebSocket message received - chatId: " + chatId + ", content: " + request.content());
        System.out.println("Principal: " + principal);
        
        // Get the authenticated user from the principal
        CustomUserDetails user = (CustomUserDetails) ((UsernamePasswordAuthenticationToken) principal).getPrincipal();
        System.out.println("User ID: " + user.getId());
        
        Set<ConstraintViolation<SendMessageRequest>> violations = validator.validate(request);
        if (!violations.isEmpty()) {
            String errorMsg = violations.stream()
                    .map(ConstraintViolation::getMessage)
                    .collect(Collectors.joining("; "));
            throw new InvalidRequestException(errorMsg);
        }
        
        System.out.println("About to call messageService.sendMessage()");
        messageService.sendMessage(chatId, request.content(), user.getId());
        System.out.println("messageService.sendMessage() completed");
    }
}
