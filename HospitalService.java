package com.bloodnet.bloodnet.service;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bloodnet.bloodnet.model.Hospital;
import com.bloodnet.bloodnet.repository.HospitalRepository;

import org.springframework.web.client.RestTemplate;
import org.springframework.http.ResponseEntity;
@Service
public class HospitalService {

    @Autowired
    private HospitalRepository repo;

    public List<Hospital> getAllHospitals() {
        return repo.findAll();
    }

    public Hospital saveHospital(Hospital h) {
        return repo.save(h);
    }
    
    public List<Hospital> getNearby(double lat, double lon) {

        List<Hospital> hospitals = repo.findAll();

        return hospitals.stream()
            .peek(h -> {
                double dist = calculateDistance(
                    lat, lon,
                    h.getLatitude(), h.getLongitude()
                );
                h.setDistance(dist);
            })
            .filter(h -> h.getDistance() <= 10) // 10 km radius
            .sorted((h1, h2) -> Double.compare(h1.getDistance(), h2.getDistance()))
            .toList();
    }

    
    public double calculateDistance(double lat1, double lon1, double lat2, double lon2) {

        double R = 6371;

        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);

        double a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                   Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2)) *
                   Math.sin(dLon/2) * Math.sin(dLon/2);

        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

        return R * c;
    }
}
