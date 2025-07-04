package com.matchme.repositories;

import com.matchme.entities.Connection;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ConnectionRepository extends JpaRepository<Connection, Long> {
    boolean existsByRequesterIdAndRecipientId(Long requesterId, Long recipientId);

    // For user to accept/decline a specific request
    // Ensure only the intended recipient can act on the request
    Optional<Connection> findByIdAndRecipient_Id(Long connectionId, Long recipientId);
}

