package com.bloodnet.bloodnet.controller;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.bloodnet.bloodnet.model.Hospital;
import com.bloodnet.bloodnet.service.HospitalService;

@RestController
@RequestMapping("/api/hospitals")
@CrossOrigin
public class HospitalController {

    @Autowired
    private HospitalService service;

    @GetMapping
    public List<Hospital> getAll() {
        return service.getAllHospitals();
    }

    @PostMapping
    public Hospital add(@RequestBody Hospital h) {
        return service.saveHospital(h);
    }
    
    @GetMapping("/nearby")
    public List<Hospital> nearby(
            @RequestParam double lat,
            @RequestParam double lon) {

        return service.getNearby(lat, lon);
    }
    
}
