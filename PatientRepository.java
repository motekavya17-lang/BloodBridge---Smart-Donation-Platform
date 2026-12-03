package com.bloodnet.bloodnet.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.bloodnet.bloodnet.model.Patient;

import java.util.List;

public interface PatientRepository extends JpaRepository<Patient, Integer> {
}
