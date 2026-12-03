package com.bloodnet.bloodnet;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BloodnetApplication {

	public static void main(String[] args) {
		SpringApplication.run(BloodnetApplication.class, args);
		System.out.println("Application Running on Port: 8080, Open URL: http://localhost:8080");
	}

}
