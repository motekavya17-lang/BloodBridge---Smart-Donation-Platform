package com.bloodnet.bloodnet.model;
import jakarta.persistence.*;

@Entity
@Table(name="requests")
public class Request {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private int patientId;
    private int donorId;
    private String status;

    public int getId() {return id;}
    
    public int getPatientId() {return patientId;}
    public void setPatientId(int patientId) {this.patientId=patientId;}
    
    public int getDonorId() {return donorId;}
    public void setDonorId(int donorId) {this.donorId=donorId;}
    
    public String getStatus() {return status;}
    public void setStatus(String status) {this.status=status;}
}
