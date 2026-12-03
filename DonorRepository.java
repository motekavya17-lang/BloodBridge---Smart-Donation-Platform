package com.bloodnet.bloodnet.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.bloodnet.bloodnet.model.Donor;

import java.util.List;
public interface DonorRepository extends JpaRepository<Donor, Integer> {
	//patient searching donor bloodgroup
	List<Donor> findByBloodGroupAndCityAndAvailableTrue(String bloodGroup, String city);

	long countByCity(String city);
}
