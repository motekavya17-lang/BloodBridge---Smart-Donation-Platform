package com.bloodnet.bloodnet.controller;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.bloodnet.bloodnet.model.User;
import com.bloodnet.bloodnet.service.UserService;

@RestController
@RequestMapping("/api/users")
@CrossOrigin
public class UserController {

    @Autowired
    private UserService service;

    // REGISTER
    @PostMapping("/register")
    public Object register(@RequestBody User user){
        try {
            return service.register(user);
        } catch (Exception e) {
            return e.getMessage();
        }
    }

    // LOGIN
    @PostMapping("/login")
    public Object login(@RequestBody User user){
        try {
            return service.login(user.getEmail(), user.getPassword());
        } catch (Exception e) {
            return e.getMessage();
        }
    }

    // FORGOT PASSWORD
    @PostMapping("/forgot")
    public Object forgotPassword(@RequestBody User user){
        try {
            return service.resetPassword(user.getEmail(), user.getPassword());
        } catch (Exception e) {
            return e.getMessage();
        }
    }
}
