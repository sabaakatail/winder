package com.matchme.controllers;

import com.matchme.dto.ChatDTO;
import com.matchme.dto.ChatListDTO;
import com.matchme.dto.MessageDTO;
import com.matchme.dto.SendMessageRequest;
import com.matchme.services.ChatService;
import com.matchme.services.CustomUserDetails;
import com.matchme.services.MessageService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/v1/api/chats")
public class ChatController {
    private final ChatService chatService;
    private final MessageService messageService;

    public ChatController(ChatService chatService, MessageService messageService) {
        this.chatService = chatService;
        this.messageService = messageService;
    }

    @GetMapping
    public ResponseEntity<List<ChatListDTO>> findAllChats(@AuthenticationPrincipal CustomUserDetails user) {
        Long currentUserId = user.getId();
        List<ChatListDTO> chats = chatService.getAllChats(currentUserId);
        return ResponseEntity.ok(chats);
    }

    @GetMapping("/{connectionId}")
    public ResponseEntity<ChatDTO> openChat(@PathVariable Long connectionId,
                                           @AuthenticationPrincipal CustomUserDetails user) {
        Long currentUserId = user.getId();
        ChatDTO chat = chatService.findOrCreateChatAndGetHistory(connectionId, currentUserId);
        return ResponseEntity.ok(chat);
    }

    // Send message using connectionId - creates chat if needed
    @PostMapping("/{connectionId}/messages")
    public ResponseEntity<MessageDTO> sendMessageByConnection(@PathVariable Long connectionId,
                                                             @RequestBody SendMessageRequest request,
                                                             @AuthenticationPrincipal CustomUserDetails user) {
        Long currentUserId = user.getId();
        MessageDTO message = messageService.sendMessageByConnection(connectionId, request.content(), currentUserId);
        return ResponseEntity.ok(message);
    }
}
