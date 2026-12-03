package com.bloodnet.bloodnet.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.bloodnet.bloodnet.model.BloodBank;
public interface BloodBankRepository extends JpaRepository<BloodBank, Integer> {
}
