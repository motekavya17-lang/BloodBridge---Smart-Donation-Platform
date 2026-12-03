package com.bloodnet.bloodnet.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.bloodnet.bloodnet.service.DashboardService;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin
public class DashboardController {

    @Autowired
    private DashboardService service;

    @GetMapping
    public Map<String, Long> getDashboard(){
        return service.getStats();
    }
}
