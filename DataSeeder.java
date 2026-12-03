package com.bloodnet.bloodnet;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.bloodnet.bloodnet.model.Donor;
import com.bloodnet.bloodnet.model.Hospital;
import com.bloodnet.bloodnet.model.BloodBank;
import com.bloodnet.bloodnet.model.Patient;
import com.bloodnet.bloodnet.model.ChatMessage;
import com.bloodnet.bloodnet.repository.BloodBankRepository;
import com.bloodnet.bloodnet.repository.DonorRepository;
import com.bloodnet.bloodnet.repository.HospitalRepository;
import com.bloodnet.bloodnet.repository.PatientRepository;
import com.bloodnet.bloodnet.repository.ChatRepository;

@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner seedDonors(DonorRepository donorRepository) {
        return args -> {
            if (donorRepository.count() > 20) {
                return;
            }

            // Mumbai coordinates: 19.0760, 72.8777
            List<Donor> sampleDonors = List.of(
                // Mumbai donors
                createDonor("Vijay Kumar", "O+", "Mumbai", "vijay.kumar@example.com", "+91-9001001122", true, 19.0760, 72.8777, 28, "Male", LocalDate.now().minusDays(45)),
                createDonor("Anjali Verma", "A+", "Mumbai", "anjali.verma@example.com", "+91-9002002233", true, 19.0775, 72.8790, 26, "Female", LocalDate.now().minusDays(60)),
                createDonor("Rahul Sharma", "B+", "Mumbai", "rahul.sharma@example.com", "+91-9003003344", true, 19.0745, 72.8765, 35, "Male", LocalDate.now().minusDays(20)),
                createDonor("Priya Singh", "O-", "Mumbai", "priya.singh@example.com", "+91-9004004455", true, 19.0755, 72.8750, 24, "Female", LocalDate.now().minusDays(75)),
                createDonor("Arjun Patel", "AB+", "Mumbai", "arjun.patel@example.com", "+91-9005005566", true, 19.0780, 72.8800, 32, "Male", LocalDate.now().minusDays(35)),
                createDonor("Neha Reddy", "A-", "Mumbai", "neha.reddy@example.com", "+91-9006006677", true, 19.0750, 72.8810, 29, "Female", LocalDate.now().minusDays(50)),
                createDonor("Akshay Rao", "B-", "Mumbai", "akshay.rao@example.com", "+91-9007007788", true, 19.0785, 72.8780, 30, "Male", LocalDate.now().minusDays(40)),
                createDonor("Divya Nair", "AB-", "Mumbai", "divya.nair@example.com", "+91-9008008899", true, 19.0740, 72.8795, 27, "Female", LocalDate.now().minusDays(65)),
                createDonor("Karan Khan", "O+", "Mumbai", "karan.khan@example.com", "+91-9009009900", true, 19.0770, 72.8760, 31, "Male", LocalDate.now().minusDays(30)),
                createDonor("Sneha Gupta", "A+", "Mumbai", "sneha.gupta@example.com", "+91-9010001011", true, 19.0765, 72.8805, 28, "Female", LocalDate.now().minusDays(55)),
                // Delhi donors
                createDonor("Amit Singh", "B+", "Delhi", "amit.singh@example.com", "+91-9011001122", true, 28.7041, 77.1025, 33, "Male", LocalDate.now().minusDays(25)),
                createDonor("Kavita Sharma", "O-", "Delhi", "kavita.sharma@example.com", "+91-9012002233", true, 28.6139, 77.2090, 29, "Female", LocalDate.now().minusDays(70)),
                createDonor("Rohit Kumar", "A+", "Delhi", "rohit.kumar@example.com", "+91-9013003344", true, 28.5355, 77.3910, 31, "Male", LocalDate.now().minusDays(15)),
                // Bangalore donors
                createDonor("Priya Rao", "AB+", "Bangalore", "priya.rao@example.com", "+91-9014004455", true, 12.9716, 77.5946, 27, "Female", LocalDate.now().minusDays(45)),
                createDonor("Vikram Joshi", "B-", "Bangalore", "vikram.joshi@example.com", "+91-9015005566", true, 13.0827, 77.5580, 34, "Male", LocalDate.now().minusDays(60)),
                // Chennai donors
                createDonor("Meera Iyer", "O+", "Chennai", "meera.iyer@example.com", "+91-9016006677", true, 13.0827, 80.2707, 26, "Female", LocalDate.now().minusDays(35)),
                createDonor("Suresh Babu", "A-", "Chennai", "suresh.babu@example.com", "+91-9017007788", true, 13.0674, 80.2376, 38, "Male", LocalDate.now().minusDays(50)),
                // Hyderabad donors
                createDonor("Rajesh Reddy", "B+", "Hyderabad", "rajesh.reddy@example.com", "+91-9018008899", true, 17.3850, 78.4867, 30, "Male", LocalDate.now().minusDays(40)),
                createDonor("Sunita Patel", "AB-", "Hyderabad", "sunita.patel@example.com", "+91-9019009900", true, 17.4399, 78.4983, 32, "Female", LocalDate.now().minusDays(55)),
                // Pune donors
                createDonor("Anand Deshmukh", "O-", "Pune", "anand.deshmukh@example.com", "+91-9020001011", true, 18.5204, 73.8567, 29, "Male", LocalDate.now().minusDays(20))
            );

            donorRepository.saveAll(sampleDonors);
            System.out.println("Seeded comprehensive donor data across major Indian cities.");
        };
    }

    @Bean
    public CommandLineRunner seedHospitals(HospitalRepository hospitalRepository) {
        return args -> {
            if (hospitalRepository.count() > 0) {
                return;
            }

            List<Hospital> sampleHospitals = List.of(
                createHospital("City Blood Center", "123 Main Street, Bandra West", "Mumbai", "+91-9876543210", 19.0544, 72.8406),
                createHospital("Hyderabad General Hospital", "45 Banjara Hills Road", "Hyderabad", "+91-9123456780", 17.3850, 78.4867),
                createHospital("Pune Health Clinic", "12 FC Road, Shivaji Nagar", "Pune", "+91-9988776655", 18.5204, 73.8567),
                createHospital("Bangalore Medical Center", "7 MG Road, Richmond Town", "Bangalore", "+91-9812345678", 12.9716, 77.5946),
                createHospital("Chennai Care Hospital", "22 Marina Beach Road", "Chennai", "+91-9090909090", 13.0827, 80.2707),
                createHospital("Delhi Heart Institute", "Sector 18, Rohini", "Delhi", "+91-9876543211", 28.7041, 77.1025),
                createHospital("Kolkata Medical College", "88 College Street", "Kolkata", "+91-9123456781", 22.5726, 88.3639),
                createHospital("Ahmedabad Civil Hospital", "Asarwa, Ahmedabad", "Ahmedabad", "+91-9988776656", 23.0225, 72.5714)
            );

            hospitalRepository.saveAll(sampleHospitals);
            System.out.println("Seeded sample hospitals for Hospitals page.");
        };
    }

    @Bean
    public CommandLineRunner seedBloodBanks(BloodBankRepository bloodBankRepository) {
        return args -> {
            if (bloodBankRepository.count() > 0) {
                return;
            }

            List<BloodBank> sampleBanks = List.of(
                createBloodBank("A+", 25, "City Blood Center", "Mumbai"),
                createBloodBank("B+", 18, "Hyderabad Blood Bank", "Hyderabad"),
                createBloodBank("O-", 8, "Pune Blood Facility", "Pune"),
                createBloodBank("AB+", 12, "Bangalore LifeCare", "Bangalore"),
                createBloodBank("A-", 5, "Chennai Health Bank", "Chennai"),
                createBloodBank("O+", 30, "Delhi Blood Bank", "Delhi"),
                createBloodBank("B-", 15, "Kolkata Blood Center", "Kolkata"),
                createBloodBank("AB-", 7, "Ahmedabad Blood Bank", "Ahmedabad")
            );

            bloodBankRepository.saveAll(sampleBanks);
            System.out.println("Seeded sample blood bank stock.");
        };
    }

    @Bean
    public CommandLineRunner seedPatients(PatientRepository patientRepository) {
        return args -> {
            if (patientRepository.count() > 0) {
                return;
            }

            List<Patient> samplePatients = List.of(
                // Mumbai - Central
                createPatient("Rajesh Kumar", "A+", "123 Bandra West, Mumbai", 19.0544, 72.8406, "Critical"),
                createPatient("Priya Sharma", "O-", "456 Andheri East, Mumbai", 19.1136, 72.8697, "Critical"),
                createPatient("Amit Patel", "B+", "789 Goregaon, Mumbai", 19.1646, 72.8493, "Urgent"),
                createPatient("Sunita Reddy", "AB+", "321 Dadar, Mumbai", 19.0178, 72.8478, "Urgent"),
                createPatient("Vikram Singh", "A-", "654 Thane, Mumbai", 19.2183, 72.9781, "Critical"),
                createPatient("Meera Joshi", "O+", "987 Powai, Mumbai", 19.1176, 72.9056, "Urgent"),
                createPatient("Ravi Gupta", "B-", "147 Chembur, Mumbai", 19.0620, 72.9024, "Urgent"),
                createPatient("Kavita Nair", "AB-", "258 Vashi, Navi Mumbai", 19.0771, 73.0116, "Critical"),
                
                // Additional Critical Cases
                createPatient("Arjun Desai", "O+", "567 Virar West, Mumbai", 19.4426, 72.7985, "Critical"),
                createPatient("Neha Kapoor", "B+", "890 Mulund, Mumbai", 19.1719, 72.9548, "Critical"),
                createPatient("Suresh Kumar", "A+", "234 Vasai Road, Mumbai", 19.4673, 72.7845, "Urgent"),
                createPatient("Divya Menon", "AB+", "678 Borivali, Mumbai", 19.2403, 72.8122, "Urgent"),
                
                // Post-Surgery Cases  
                createPatient("Harish Patel", "O-", "345 Fort, Mumbai", 18.9520, 72.8347, "Urgent"),
                createPatient("Shweta Rao", "B-", "412 Kala Ghoda, Mumbai", 18.9669, 72.8350, "Urgent"),
                createPatient("Rohit Iyer", "AB-", "901 Worli, Mumbai", 19.0176, 72.8194, "Critical"),
                createPatient("Sanjana Singh", "A-", "556 Bhayandar, Mumbai", 19.3031, 72.7652, "Urgent"),
                
                // Emergency Ward Cases
                createPatient("Vikram Reddy", "O+", "789 Santacruz, Mumbai", 19.0883, 72.8150, "Critical"),
                createPatient("Anjali Gupta", "B+", "234 Mahim, Mumbai", 19.0440, 72.8296, "Urgent"),
                createPatient("Deepak Sharma", "A+", "567 Colaba, Mumbai", 18.9637, 72.8341, "Critical"),
                createPatient("Pooja Verma", "AB+", "890 Malabar Hill, Mumbai", 19.0304, 72.8205, "Urgent")
            );

            patientRepository.saveAll(samplePatients);
            System.out.println("Seeded 20 emergency patients for blood request broadcast.");
        };
    }

    @Bean
    public CommandLineRunner seedChatMessages(ChatRepository chatRepository) {
        return args -> {
            if (chatRepository.count() > 0) {
                return;
            }

            List<ChatMessage> sampleMessages = List.of(
                createChatMessage(1, 1, 2, "Hello, I need A+ blood urgently for my patient.", LocalDateTime.now().minusHours(2)),
                createChatMessage(1, 2, 1, "I can help. I'm available at City Blood Center.", LocalDateTime.now().minusHours(1).minusMinutes(45)),
                createChatMessage(2, 3, 4, "Patient requires O- blood. Please assist.", LocalDateTime.now().minusHours(3)),
                createChatMessage(2, 4, 3, "Blood bank has limited stock. Alternative arrangements needed.", LocalDateTime.now().minusHours(2).minusMinutes(30)),
                createChatMessage(3, 5, 6, "B+ blood request for emergency surgery.", LocalDateTime.now().minusHours(1)),
                createChatMessage(3, 6, 5, "Donor located. Coordinating transport.", LocalDateTime.now().minusMinutes(30))
            );

            chatRepository.saveAll(sampleMessages);
            System.out.println("Seeded sample chat messages for communication.");
        };
    }

    private Donor createDonor(String name, String bloodGroup, String city, String email, String mobile,
                              boolean available, double latitude, double longitude,
                              int age, String gender, LocalDate lastDonationDate) {
        Donor donor = new Donor();
        donor.setName(name);
        donor.setBloodGroup(bloodGroup);
        donor.setCity(city);
        donor.setEmail(email);
        donor.setMobile(mobile);
        donor.setAvailable(available);
        // Latitude and longitude not used in Donor model - calculated on frontend based on city
        donor.setAge(age);
        donor.setGender(gender);
        donor.setLastDonationDate(lastDonationDate);
        return donor;
    }

    private Hospital createHospital(String name, String address, String city, String phone,
                                    double latitude, double longitude) {
        Hospital hospital = new Hospital();
        hospital.setName(name);
        hospital.setAddress(address);
        hospital.setCity(city);
        hospital.setPhone(phone);
        hospital.setLatitude(latitude);
        hospital.setLongitude(longitude);
        return hospital;
    }

    private BloodBank createBloodBank(String bloodType, int units, String bankName, String city) {
        BloodBank bank = new BloodBank();
        bank.setBloodType(bloodType);
        bank.setUnits(units);
        bank.setBankName(bankName);
        bank.setCity(city);
        return bank;
    }

    private Patient createPatient(String name, String bloodGroup, String address, double latitude, double longitude, String status) {
        Patient patient = new Patient();
        patient.setName(name);
        patient.setBloodGroup(bloodGroup);
        patient.setAddress(address);
        patient.setLatitude(latitude);
        patient.setLongitude(longitude);
        patient.setStatus(status);
        return patient;
    }

    private ChatMessage createChatMessage(int requestId, int senderId, int receiverId, String message, LocalDateTime time) {
        ChatMessage chat = new ChatMessage();
        chat.setRequestId(requestId);
        chat.setSenderId(senderId);
        chat.setReceiverId(receiverId);
        chat.setMessage(message);
        chat.setTime(time);
        return chat;
    }
}
