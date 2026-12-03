package com.bloodnet.bloodnet.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.bloodnet.bloodnet.model.Request;

import java.util.List;
public interface RequestRepository extends JpaRepository<Request, Integer> {

    List<Request> findByDonorId(int donorId);

    List<Request> findByPatientId(int patientId);
}
