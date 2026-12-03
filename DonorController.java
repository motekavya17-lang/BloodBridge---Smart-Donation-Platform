package com.bloodnet.bloodnet.controller;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.bloodnet.bloodnet.model.Donor;
import com.bloodnet.bloodnet.service.DonorService;

import java.time.LocalDate;
@RestController
@CrossOrigin
@RequestMapping("/api/donors")
public class DonorController {

    @Autowired
    private DonorService service;

    @PostMapping("/adddonor")
    public Donor addDonor(@RequestBody Donor donor){
        return service.saveDonor(donor);
    }

    @GetMapping("getdonors")
    public List<Donor> getDonors(){
    	List<Donor> donors = service.getAll();

        donors.forEach(d -> d.setMobile(null)); 

        return donors;
    }
    
 //Nearby search
    @GetMapping("/nearby")
    public List<Donor> nearby(
            @RequestParam String bloodGroup){

        List<Donor> donors = service.searchNearby(bloodGroup);

        donors.forEach(d -> d.setMobile(null)); // privacy

        return donors;
    }
    
    @GetMapping("/nextEligible")
    public String nextEligible(@RequestParam int id){

        Donor d = service.getById(id);

        if(d.getLastDonationDate() == null){
            return "No donation yet";
        }

        LocalDate next =
            d.getLastDonationDate().plusDays(90);

        return "Next Eligible Date: " + next;
    }
}
