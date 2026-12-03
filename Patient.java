package com.bloodnet.bloodnet.model;
import jakarta.persistence.*;

@Entity
@Table(name="patients")
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;
    private String bloodGroup;
    private String address;
    private String hospital;
    private String mobile;

    private double latitude;
    private double longitude;

    private String status;
    
    public int getId() {return id;}
    
    public String getName() {return name;}
    public void setName(String name) {this.name=name;}
    
    public String getBloodGroup() {return bloodGroup;}
    public void setBloodGroup(String bloodGroup) {this.bloodGroup=bloodGroup;}
    
    public String getAddress() {return address;}
    public void setAddress(String address) {this.address=address;}

    public String getHospital() { return hospital; }
    public void setHospital(String hospital) { this.hospital = hospital; }

    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }
    
    public double getLatitude() {return latitude;}
	public void setLatitude(double latitude) {this.latitude=latitude;}
	
	public double getLongitude() {return longitude;}
	public void setLongitude(double longitude) {this.longitude=longitude;}
    public String getStatus() {return status;}
    public void setStatus(String status) {this.status=status;}
    }
