package com.bloodnet.bloodnet.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.bloodnet.bloodnet.model.Notification;
import com.bloodnet.bloodnet.service.NotificationService;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @GetMapping("/donor/{donorId}")
    public List<Notification> getNotifications(@PathVariable int donorId) {
        return notificationService.findNotificationsForDonor(donorId);
    }

    @PutMapping("/read/{id}")
    public Notification markAsRead(@PathVariable int id) {
        return notificationService.markAsRead(id);
    }
}
