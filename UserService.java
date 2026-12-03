package com.bloodnet.bloodnet.service;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.bloodnet.bloodnet.model.User;
import com.bloodnet.bloodnet.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository repo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

 // REGISTER
    public String register(User user){

        User existing = repo.findByEmail(user.getEmail());

        if(existing != null){
            throw new RuntimeException("User already exists");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        repo.save(user);
        return "Registered successfully";
    }

//login
    public String login(String email, String password){

        User u = repo.findByEmail(email);

        if(u == null){
            throw new RuntimeException("User not found");
        }

        if(!passwordEncoder.matches(password, u.getPassword())){
            throw new RuntimeException("Invalid password");
        }

        return jwtUtil.generateToken(email);
    }
    
 // FORGOT PASSWORD
    public String resetPassword(String email, String newPassword){

        User u = repo.findByEmail(email);

        if(u == null){
            throw new RuntimeException("User not found");
        }

        u.setPassword(passwordEncoder.encode(newPassword));
        repo.save(u);

        return "Password updated successfully";
    }
}
