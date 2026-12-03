package com.bloodnet.bloodnet.model;
import jakarta.persistence.*;
@Entity
public class Hospital {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String name;
    private String address;
    private String city;
    private String phone;
    private double latitude;
    private double longitude;

    @Transient
    private double distance; // UI kosam
    
    public int getId() {return id;}
    
    public String getName() {return name;}
    public void setName(String name) {this.name=name;}
    
    public String getAddress() {return address;}
    public void setAddress(String address) {this.address=address;}
    
    public String getCity() {return city;}
    public void setCity(String city) {this.city=city;}
    
    public String getPhone() {return phone;}
    public void setPhone(String phone) {this.phone=phone;}
    
    public double getLatitude() {return latitude;}
	public void setLatitude(double latitude) {this.latitude=latitude;}
	
	public double getLongitude() {return longitude;}
	public void setLongitude(double longitude) {this.longitude=longitude;}
	
	public double getDistance() {
	    return distance;
	}

	public void setDistance(double distance) {
	    this.distance = distance;
	}
}
    
    
