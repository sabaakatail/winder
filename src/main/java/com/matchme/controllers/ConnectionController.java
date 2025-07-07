package com.matchme.controllers;

import com.matchme.dto.ConnectionRequestDTO;
import com.matchme.dto.ConnectionResponseDTO;
import com.matchme.entities.Connection;
import com.matchme.services.ConnectionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import static com.matchme.utils.SecurityUtils.getCurrentUserId;

@RestController
@RequestMapping("/v1/api/connections")
public class ConnectionController {

    private final ConnectionService connectionService;

    public ConnectionController(ConnectionService connectionService) {
        this.connectionService = connectionService;
    }

    @GetMapping
    public ResponseEntity<List<Long>> getAllConnections() {
        Long userId = getCurrentUserId();
        List<Long> connections = connectionService.getConnections(userId);
        return ResponseEntity.ok(connections);
    }

    @PostMapping
    public ResponseEntity<ConnectionResponseDTO> requestConnection(@Valid @RequestBody ConnectionRequestDTO request) {
        Long requesterId = getCurrentUserId();
        Connection connection = connectionService.requestConnection(requesterId, request.getRecipientId());
        ConnectionResponseDTO response = ConnectionResponseDTO.fromEntity(connection);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{id}/accept")
    public ResponseEntity<ConnectionResponseDTO> acceptConnection(@PathVariable Long id) {
        Long recipientId = getCurrentUserId();
        Connection connection = connectionService.acceptConnection(id, recipientId);
        ConnectionResponseDTO response = ConnectionResponseDTO.fromEntity(connection);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<Void> rejectConnection(@PathVariable Long id) {
        Long recipientId = getCurrentUserId();
        connectionService.rejectConnection(id, recipientId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{targetUserId}")
    public ResponseEntity<Void> disconnect(@PathVariable Long targetUserId) {
        Long userId = getCurrentUserId();
        connectionService.disconnect(userId, targetUserId);
        return ResponseEntity.noContent().build();
    }
}
