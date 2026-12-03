package com.bloodnet.bloodnet.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bloodnet.bloodnet.model.Notification;
import com.bloodnet.bloodnet.model.Donor;
import com.bloodnet.bloodnet.model.Patient;
import com.bloodnet.bloodnet.model.Request;
import com.bloodnet.bloodnet.repository.NotificationRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.concurrent.CompletableFuture;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository repository;

    @Autowired
    private EmailService emailService;

    public Notification save(Notification notification) {
        return repository.save(notification);
    }

    public List<Notification> findNotificationsForDonor(int donorId) {
        return repository.findByDonorIdOrderByCreatedAtDesc(donorId);
    }

    public Notification markAsRead(int id) {
        Notification notification = repository.findById(id).orElseThrow();
        notification.setRead(true);
        return repository.save(notification);
    }

    public void notifyDonorForRequest(Donor donor, Patient patient, Request request) {
        String title = "Emergency Blood Request";
        String message = String.format(
            "Patient %s requires %s blood. Request ID: %d. Check your BloodNet dashboard for details.",
            patient.getName(), patient.getBloodGroup(), request.getId()
        );

        Notification notification = new Notification();
        notification.setDonorId(donor.getId());
        notification.setRequestId(request.getId());
        notification.setTitle(title);
        notification.setMessage(message);
        notification.setRead(false);
        notification.setCreatedAt(LocalDateTime.now());
        repository.save(notification);

        if (donor.getEmail() != null && !donor.getEmail().isBlank()) {
            String body = message + "\n\nHospital: " + (patient.getHospital() == null ? "N/A" : patient.getHospital())
                    + "\nContact: " + (patient.getMobile() == null ? "N/A" : patient.getMobile())
                    + "\nRequest URL: http://localhost:8080/chat?requestId=" + request.getId() + "&senderId=" + donor.getId() + "&receiverId=" + patient.getId();
            CompletableFuture.runAsync(() -> emailService.sendEmail(donor.getEmail(), title, body));
        }
    }
}
