package com.bloodnet.bloodnet.model;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity
@Table(name="chatmessages")
public class ChatMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private int requestId; // linking request
    private int senderId;
    private int receiverId;

    private String message;

    private LocalDateTime time;
    
    public int getId() {return id;}
    
    public int getRequestId() {return requestId;}
    public void setRequestId(int requestId) {this.requestId=requestId;}
    
    public int getSenderId() {return senderId;}
    public void setSenderId(int senderId) {this.senderId=senderId;}
    
    public int getReceiverId() {return receiverId;}
    public void setReceiverId(int receiverId) {this.receiverId=receiverId;}
    
    public String getMessage() {return message;}
    public void setMessage(String message) {this.message=message;}
    
    public LocalDateTime getTime() {
	    return time;
	}

	public void setTime(LocalDateTime time) {
	    this.time =time;
	}

    
}
