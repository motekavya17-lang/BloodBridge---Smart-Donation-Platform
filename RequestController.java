package com.bloodnet.bloodnet.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.bloodnet.bloodnet.model.Request;
import com.bloodnet.bloodnet.model.RequestWithDonor;
import com.bloodnet.bloodnet.model.Donor;
import com.bloodnet.bloodnet.service.RequestService;
import com.bloodnet.bloodnet.service.DonorService;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin
public class RequestController {

    @Autowired
    private RequestService requestService;

    @Autowired
    private DonorService donorService;

    @PostMapping("/broadcast")
    public List<Request> broadcastRequest(
            @RequestParam int patientId,
            @RequestParam String bloodGroup) {
        return requestService.sendToNearbyDonors(patientId, bloodGroup);
    }

    @PutMapping("/update")
    public Request updateStatus(
            @RequestParam int id,
            @RequestParam String status) {
        return requestService.updateStatus(id, status);
    }

    @GetMapping("/contact")
    public String getContact(@RequestParam int requestId) {
        Request request = requestService.getById(requestId);
        if (!"ACCEPTED".equalsIgnoreCase(request.getStatus())) {
            throw new RuntimeException("Contact is available only for accepted requests.");
        }

        Donor donor = donorService.getById(request.getDonorId());
        return donor.getMobile() != null ? donor.getMobile() : "Contact not available";
    }

    @GetMapping("/donor/{donorId}")
    public List<RequestWithDonor> getRequestsForDonor(@PathVariable int donorId) {
        return requestService.getRequestsForDonor(donorId);
    }
}
