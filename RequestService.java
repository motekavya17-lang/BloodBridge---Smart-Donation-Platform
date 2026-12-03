package com.bloodnet.bloodnet.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.bloodnet.bloodnet.model.Request;
import com.bloodnet.bloodnet.model.RequestWithDonor;
import com.bloodnet.bloodnet.model.Donor;
import com.bloodnet.bloodnet.model.Patient;
import com.bloodnet.bloodnet.repository.RequestRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.ArrayList;
@Service
public class RequestService {

    @Autowired
    private RequestRepository repo;

    @Autowired
    private DonorService donorService;

    @Autowired
    private PatientService patientService;

    @Autowired
    private NotificationService notificationService;

    //  Broadcast request
    public List<Request> sendToNearbyDonors(int patientId,
                                           String bloodGroup){

        Patient patient = patientService.getById(patientId);
        List<Donor> donors =
            donorService.searchNearby(bloodGroup);

        List<Request> requests = new ArrayList<>();

        for(Donor d : donors){
            Request r = new Request();
            r.setPatientId(patientId);
            r.setDonorId(d.getId());
            r.setStatus("PENDING");
            Request saved = repo.save(r);
            requests.add(saved);
            notificationService.notifyDonorForRequest(d, patient, saved);
        }

        return requests;
    }
    
    public Request updateStatus(int id, String status){

        Request r = repo.findById(id).orElseThrow();

        // check already accepted
        List<Request> all =
            repo.findByPatientId(r.getPatientId());

        boolean alreadyAccepted =
            all.stream().anyMatch(req ->
                req.getStatus().equals("ACCEPTED"));

        if(alreadyAccepted && status.equals("ACCEPTED")){
            throw new RuntimeException("Already accepted by another donor");
        }

        r.setStatus(status);
        if(status.equals("ACCEPTED")){

            // 🔥 reject others
            List<Request> others = repo.findByPatientId(r.getPatientId());

            for(Request req : others){
                if(req.getId() != r.getId()){
                    req.setStatus("REJECTED");
                    repo.save(req);
                }
            }

            // donor update
            Donor donor = donorService.getById(r.getDonorId());
            donor.setLastDonationDate(LocalDate.now());
            donor.setAvailable(false);
            donorService.saveDonor(donor);
        }

        return repo.save(r);
    }

    public Request getById(int id) {
        return repo.findById(id).orElseThrow();
    }

    public List<RequestWithDonor> getRequestsForDonor(int donorId) {
        List<Request> requests = repo.findByDonorId(donorId);
        return requests.stream().map(req -> {
            Donor donor = donorService.getById(req.getDonorId());
            return new RequestWithDonor(req, donor);
        }).toList();
    }
}
