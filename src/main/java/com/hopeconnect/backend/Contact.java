package com.hopeconnect.backend;

import jakarta.persistence.*;

@Entity
@Table(name = "contact_messages") // "contact" is a reserved word in SQL, so we use "contact_messages"
public class Contact {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String mobileNumber;

    @Column(columnDefinition = "TEXT") // Allows for long messages
    private String message;

    // --- Getters and Setters ---

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getMobileNumber() { return mobileNumber; }
    public void setMobileNumber(String mobileNumber) { this.mobileNumber = mobileNumber; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}
