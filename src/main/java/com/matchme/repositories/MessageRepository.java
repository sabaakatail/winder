package com.matchme.repositories;

import com.matchme.entities.Message;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
    // Fetch messages by chat, ordered, paginated
    Page<Message> findByChatIdOrderByCreatedAtAsc(Long chatId, Pageable pageable);
    Page<Message> findByChatIdOrderByCreatedAtDesc(Long chatId, Pageable pageable);
}
