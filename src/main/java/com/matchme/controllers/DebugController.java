package com.matchme.controllers;

import com.matchme.repositories.MessageRepository;
import com.matchme.repositories.ChatRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/v1/api/debug")
public class DebugController {
    
    private final MessageRepository messageRepository;
    private final ChatRepository chatRepository;
    
    public DebugController(MessageRepository messageRepository, ChatRepository chatRepository) {
        this.messageRepository = messageRepository;
        this.chatRepository = chatRepository;
    }
    
    @GetMapping("/counts")
    public Map<String, Long> getCounts() {
        Map<String, Long> counts = new HashMap<>();
        counts.put("totalMessages", messageRepository.count());
        counts.put("totalChats", chatRepository.count());
        return counts;
    }
}
