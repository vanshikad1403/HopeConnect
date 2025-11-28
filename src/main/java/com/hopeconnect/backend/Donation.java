package com.hopeconnect.backend;

import jakarta.persistence.*;
import java.util.List;
import java.sql.Timestamp;

@Entity                 // Tells Spring this is a table
@Table(name = "donations") // Links to the "donations" table
public class Donation {

    @Id // Marks this as the Primary Key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-increment
    private Integer id;

    private String name;
    private String email;
    private String category;
    private String description;

    @Column(name = "created_at", insertable = false, updatable = false)
    private Timestamp createdAt;

    // This defines the other side of the relationship.
    // One Donation has Many Requests.
    @OneToMany(mappedBy = "donation")
    private List<Request> requests;

    // --- (You don't need to add getters/setters for this list) ---

    // --- Getters and Setters ---
    // Spring Data JPA needs these to function

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Timestamp getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Timestamp createdAt) {
        this.createdAt = createdAt;
    }

} // <-- This is the correct place for the class's closing brace
