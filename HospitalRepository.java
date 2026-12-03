package com.bloodnet.bloodnet.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.bloodnet.bloodnet.model.Hospital;
public interface HospitalRepository extends JpaRepository<Hospital, Integer> {
}
