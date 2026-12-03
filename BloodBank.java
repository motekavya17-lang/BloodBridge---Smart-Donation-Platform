package com.bloodnet.bloodnet.model;
import jakarta.persistence.*;
@Entity
public class BloodBank {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "bloodGroup")
    private String bloodType;
    private int units;
    private String bankName;
    private String city;

    public int getId() {return id;}
    
    public String getBloodType() {return bloodType;}
    public void setBloodType(String bloodType) {this.bloodType=bloodType;}
    
    public int getUnits() {return units;}
    public void setUnits(int units) {this.units=units;}

    public String getBankName() {return bankName;}
    public void setBankName(String bankName) {this.bankName=bankName;}

    public String getCity() {return city;}
    public void setCity(String city) {this.city=city;}
    
}
