package com.bloodnet.bloodnet.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.bloodnet.bloodnet.model.Patient;
import com.bloodnet.bloodnet.repository.PatientRepository;

@Service
public class PatientService {

    @Autowired
    private PatientRepository repo;

    public Patient savePatient(Patient patient){
        return repo.save(patient);
    }

    public Patient getById(int id){
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Patient not found"));
    }
}
