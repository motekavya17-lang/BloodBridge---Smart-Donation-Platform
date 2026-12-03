package com.bloodnet.bloodnet.model;

public class RequestWithDonor {

    private int id;
    private int patientId;
    private int donorId;
    private String status;

    private String donorName;
    private String donorEmail;
    private String donorCity;
    private String donorBloodGroup;
    private int donorAge;
    private String donorGender;
    private double donorDistance;

    public RequestWithDonor() {
    }

    public RequestWithDonor(Request request, Donor donor) {
        this.id = request.getId();
        this.patientId = request.getPatientId();
        this.donorId = request.getDonorId();
        this.status = request.getStatus();
        this.donorName = donor.getName();
        this.donorEmail = donor.getEmail();
        this.donorCity = donor.getCity();
        this.donorBloodGroup = donor.getBloodGroup();
        this.donorAge = donor.getAge();
        this.donorGender = donor.getGender();
        this.donorDistance = donor.getDistance();
    }

    public int getId() { return id; }
    public int getPatientId() { return patientId; }
    public int getDonorId() { return donorId; }
    public String getStatus() { return status; }
    public String getDonorName() { return donorName; }
    public String getDonorEmail() { return donorEmail; }
    public String getDonorCity() { return donorCity; }
    public String getDonorBloodGroup() { return donorBloodGroup; }
    public int getDonorAge() { return donorAge; }
    public String getDonorGender() { return donorGender; }
    public double getDonorDistance() { return donorDistance; }
}
