package com.bloodnet.bloodnet.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.bloodnet.bloodnet.model.User;
public interface UserRepository extends JpaRepository<User, Integer> {

    User findByEmail(String email);
}
