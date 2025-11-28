package com.hopeconnect.backend;

import jakarta.persistence.*;

@Entity
@Table(name = "requests") // This will create a table named "requests"
public class Request {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String phone;
    private String address;

    @Column(columnDefinition = "TEXT") // Allows for longer messages
    private String description;

    // This links the Request back to the Donation
    // One Donation can have Many Requests
    @ManyToOne
    @JoinColumn(name = "donation_id", nullable = false)
    private Donation donation;

    // --- Getters and Setters ---
    // (Your IDE can generate these, or you can copy/paste)

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Donation getDonation() { return donation; }
    public void setDonation(Donation donation) { this.donation = donation; }
}
