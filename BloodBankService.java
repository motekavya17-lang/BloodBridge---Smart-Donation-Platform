package com.bloodnet.bloodnet.service;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bloodnet.bloodnet.model.BloodBank;
import com.bloodnet.bloodnet.repository.BloodBankRepository;
@Service
public class BloodBankService {

    @Autowired
    private BloodBankRepository repo;

    public List<BloodBank> getAllStock() {
        return repo.findAll();
    }

    public BloodBank saveStock(BloodBank b) {
        return repo.save(b);
    }
}
