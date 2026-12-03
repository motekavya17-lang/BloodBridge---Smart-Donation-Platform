package com.bloodnet.bloodnet.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.bloodnet.bloodnet.model.Notification;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Integer> {
    List<Notification> findByDonorIdOrderByCreatedAtDesc(int donorId);
}
