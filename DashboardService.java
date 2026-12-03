package com.bloodnet.bloodnet.service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bloodnet.bloodnet.repository.DonorRepository;
import com.bloodnet.bloodnet.repository.PatientRepository;
import com.bloodnet.bloodnet.repository.RequestRepository;

@Service
public class DashboardService {

    @Autowired
    private DonorRepository donorRepo;

    @Autowired
    private PatientRepository patientRepo;

    @Autowired
    private RequestRepository requestRepo;

    public Map<String, Long> getStats(){

        Map<String, Long> map = new HashMap<>();

        // total counts
        map.put("totalDonors", donorRepo.count());
        map.put("totalPatients", patientRepo.count());
        map.put("totalRequests", requestRepo.count());

        // accepted
        long accepted = requestRepo.findAll().stream()
                .filter(r -> "ACCEPTED".equals(r.getStatus()))
                .count();

        // pending
        long pending = requestRepo.findAll().stream()
                .filter(r -> "PENDING".equals(r.getStatus()))
                .count();

        map.put("accepted", accepted);
        map.put("pending", pending);

        return map;
    }
}
