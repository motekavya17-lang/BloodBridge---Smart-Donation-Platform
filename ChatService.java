package com.bloodnet.bloodnet.service;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bloodnet.bloodnet.model.ChatMessage;
import com.bloodnet.bloodnet.model.Request;
import com.bloodnet.bloodnet.repository.ChatRepository;
import com.bloodnet.bloodnet.repository.RequestRepository;
import java.time.LocalDateTime;


@Service
public class ChatService {

    @Autowired
    private ChatRepository repo;
    
    @Autowired
    private RequestRepository requestRepo;

    public ChatMessage send(ChatMessage msg){

        Request r = requestRepo.findById(msg.getRequestId()).orElseThrow();

        if(!r.getStatus().equals("ACCEPTED")){
            throw new RuntimeException("Chat not allowed");
        }

        msg.setTime(LocalDateTime.now());
        return repo.save(msg);
    }
    

    public List<ChatMessage> getChat(int requestId){
        return repo.findByRequestId(requestId);
    }
}
