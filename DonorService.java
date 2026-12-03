package com.bloodnet.bloodnet.service;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bloodnet.bloodnet.model.Donor;
import com.bloodnet.bloodnet.repository.DonorRepository;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

@Service
public class DonorService {

    @Autowired
    private DonorRepository repo;

    //for inserting
    public Donor saveDonor(Donor donor){
        return repo.save(donor);
    }
    
   //for displaying
    public List<Donor> getAll(){
        return repo.findAll();
    }
        
     // Nearby search (IMPORTANT)
    public List<Donor> searchNearby(String bloodGroup){

        List<Donor> donors = repo.findAll();

        return donors.stream()
            .filter(d->d.getBloodGroup()!=null && d.getBloodGroup().equalsIgnoreCase(bloodGroup))
            .filter(Donor::isAvailable)
            .filter(this::isEligible)
            .peek(d -> d.setDistance(generateRandomDistance()))
            .sorted((d1, d2) -> Double.compare(d1.getDistance(), d2.getDistance()))
            .toList();
    }

    public List<Donor> searchFallback(String bloodGroup) {
        List<Donor> donors = repo.findAll();

        return donors.stream()
            .filter(Donor::isAvailable)
            .filter(this::isEligible)
            .peek(d -> d.setDistance(generateRandomDistance()))
            .sorted((d1, d2) -> {
                int score1 = getBloodGroupPriority(d1.getBloodGroup(), bloodGroup);
                int score2 = getBloodGroupPriority(d2.getBloodGroup(), bloodGroup);
                if (score1 != score2) {
                    return Integer.compare(score1, score2);
                }
                return Double.compare(d1.getDistance(), d2.getDistance());
            })
            .toList();
    }

    private double generateRandomDistance() {
        return Math.round((1 + Math.random() * 14.0) * 10.0) / 10.0;
    }

    private int getBloodGroupPriority(String donorBloodGroup, String requestedGroup) {
        if (requestedGroup == null || requestedGroup.isBlank() || requestedGroup.equalsIgnoreCase("All")) {
            return 1;
        }
        return donorBloodGroup.equalsIgnoreCase(requestedGroup) ? 0 : 1;
    }
    
        
        //distance checking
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
        
        public boolean isEligible(Donor d){

            if(d.getAge() < 18){
                return false;
            }

            if(d.getLastDonationDate() != null){

                long days = ChronoUnit.DAYS.between(
                    d.getLastDonationDate(),
                    LocalDate.now()
                );

                if(days < 90){
                    return false;
                }
            }

            return true;
        }
        
        public void checkReminders(){

            List<Donor> donors = repo.findAll();

            for(Donor d : donors){

                if(d.getLastDonationDate() != null){

                    long days = ChronoUnit.DAYS.between(
                        d.getLastDonationDate(),
                        LocalDate.now()
                    );

                    if(days >= 90){
                        System.out.println("🔔 Donor "
                            + d.getName() +
                            " can donate again");
                    }
                }
            }
        }
        
        public Donor getById(int id){
            return repo.findById(id).orElseThrow();
        }
    }
