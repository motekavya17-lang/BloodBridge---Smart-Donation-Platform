package com.bloodnet.bloodnet.controller;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.bloodnet.bloodnet.model.BloodBank;
import com.bloodnet.bloodnet.service.BloodBankService;

@RestController
@RequestMapping("/api/bloodbank")
@CrossOrigin
public class BloodBankController {

    @Autowired
    private BloodBankService service;

    @GetMapping
    public List<BloodBank> getAll() {
        return service.getAllStock();
    }

    @PostMapping
    public BloodBank add(@RequestBody BloodBank b) {
        return service.saveStock(b);
    }
}
