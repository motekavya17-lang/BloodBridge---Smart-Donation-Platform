package com.bloodnet.bloodnet.model;
import jakarta.persistence.*;
import java.time.LocalDate;
@Entity
@Table(name="donors")
public class Donor{
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
    private int id;

	@Column(name="name")
    private String name;
	@Column(name = "bloodGroup")
    private String bloodGroup;
	@Column(name = "city")
    private String city;
    @Column(name = "email")
    private String email;
    @Column(name = "mobile")
    private String mobile;
	@Column(name = "available")
    private boolean available;
	
	private int age;
	private String gender;
	
	@Transient
	private double distance;
	
	private LocalDate lastDonationDate;
	
	public int getId() { return id; }
	
	public String getName() {return name;}
	public void setName(String name) {this.name=name;}
	
	public String getBloodGroup() {return bloodGroup;}
	public void setBloodGroup(String bloodGroup) {this.bloodGroup=bloodGroup;}
	
	public String getCity() {return city;}
	public void setCity(String city) {this.city= city;}

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getMobile() {return mobile;}
    public void setMobile(String mobile) {this.mobile= mobile;}

    public boolean isAvailable() {return available;}
    public void setAvailable(boolean available) {this.available=available;}
	
	public double getDistance() {return distance;}

	public void setDistance(double distance) {
	    this.distance = distance;
	}
	
	public int getAge() { return age; }
	public void setAge(int age) { this.age = age; }

	public String getGender() { return gender; }
	public void setGender(String gender) { this.gender = gender; }
	
	public LocalDate getLastDonationDate() {
	    return lastDonationDate;
	}

	public void setLastDonationDate(LocalDate lastDonationDate) {
	    this.lastDonationDate = lastDonationDate;
	}
}
	
