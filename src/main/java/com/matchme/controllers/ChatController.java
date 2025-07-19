package com.matchme.controllers;

import com.matchme.dto.ChatDTO;
import com.matchme.dto.ChatListDTO;
import com.matchme.services.ChatService;
import com.matchme.services.CustomUserDetails;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/v1/api/chats")
public class ChatController {
    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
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
}
