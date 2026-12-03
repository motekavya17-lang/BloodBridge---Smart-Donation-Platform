package com.bloodnet.bloodnet.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.bloodnet.bloodnet.model.ChatMessage;
import java.util.List;
public interface ChatRepository extends JpaRepository<ChatMessage, Integer> {

    List<ChatMessage> findByRequestId(int requestId);
}
