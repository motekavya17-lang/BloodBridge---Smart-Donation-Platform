package com.bloodnet.bloodnet.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.bloodnet.bloodnet.model.Patient;
import com.bloodnet.bloodnet.model.Donor;
import com.bloodnet.bloodnet.service.PatientService;
import com.bloodnet.bloodnet.service.DonorService;
import java.util.List;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin
public class PatientController {

    @Autowired
    private PatientService service;
    @Autowired
    private DonorService donorService;

    @PostMapping
    public Patient addPatient(@RequestBody Patient patient){
        return service.savePatient(patient);
    }
    
    @GetMapping("/search")
    public List<Donor> searchDonors(
            @RequestParam String bloodGroup){

        List<Donor> donors = donorService.searchNearby(bloodGroup);

        donors.forEach(d -> d.setMobile(null)); // 🔐 privacy

        return donors;
    }
}
