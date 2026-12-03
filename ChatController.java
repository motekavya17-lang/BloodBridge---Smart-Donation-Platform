package com.bloodnet.bloodnet.controller;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.bloodnet.bloodnet.model.ChatMessage;
import com.bloodnet.bloodnet.service.ChatService;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin
public class ChatController {

    @Autowired
    private ChatService service;

    @PostMapping("/send")
    public ChatMessage send(@RequestBody ChatMessage msg){
        return service.send(msg);
    }

    @GetMapping("/get")
    public List<ChatMessage> get(@RequestParam int requestId){
        return service.getChat(requestId);
    }
}
