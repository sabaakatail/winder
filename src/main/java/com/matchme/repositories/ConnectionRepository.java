package com.matchme.repositories;

import com.matchme.entities.Connection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ConnectionRepository extends JpaRepository<Connection, Long> {
    boolean existsByRequesterIdAndRecipientId(Long requesterId, Long recipientId);

    // For user to accept/decline a specific request
    // Ensure only the intended recipient can act on the request
    Optional<Connection> findByIdAndRecipient_Id(Long connectionId, Long recipientId);

    // Query for find the "friends list"
    @Query("""
    SELECT 
        CASE 
            WHEN c.requester.id = :userId THEN c.recipient.id 
            ELSE c.requester.id 
        END 
    FROM Connection c 
    WHERE c.status = 'ACCEPTED' 
      AND (c.requester.id = :userId OR c.recipient.id = :userId)
""")
    List<Long> findConnectedUserIds(@Param("userId") Long userId);
}

