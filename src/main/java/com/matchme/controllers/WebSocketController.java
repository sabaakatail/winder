package com.matchme.controllers;

import com.matchme.dto.SendMessageRequest;
import com.matchme.exceptions.InvalidRequestException;
import com.matchme.services.CustomUserDetails;
import com.matchme.services.MessageService;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.Valid;
import jakarta.validation.Validator;
import org.apache.coyote.BadRequestException;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.validation.Errors;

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
                           @AuthenticationPrincipal CustomUserDetails user) {
        Set<ConstraintViolation<SendMessageRequest>> violations = validator.validate(request);
        if (!violations.isEmpty()) {
            String errorMsg = violations.stream()
                    .map(ConstraintViolation::getMessage)
                    .collect(Collectors.joining("; "));
            throw new InvalidRequestException(errorMsg);
        }
        messageService.sendMessage(chatId, request.content(), user.getId());
    }
}
