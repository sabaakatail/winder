package com.matchme.repositories;

import com.matchme.entities.Connection;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ConnectionRepository extends JpaRepository<Connection, Long> {
    boolean existsByRequesterIdAndRecipientId(Long requesterId, Long recipientId);
}
