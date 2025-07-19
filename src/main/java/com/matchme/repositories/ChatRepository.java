package com.matchme.repositories;

import com.matchme.entities.Chat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ChatRepository extends JpaRepository<Chat, Long> {
    // Find a chat by connection ID
    Optional<Chat> findByConnectionId(Long connectionId);

    // Find all chats that a specific user is a part of, sort by latest message
    List<Chat> findByUser1IdOrUser2IdOrderByLastMessageAtDesc(Long userId, Long userIdAgain);
}
