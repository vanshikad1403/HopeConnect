package com.hopeconnect.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

// We extend JpaRepository, telling it to manage <Donation, Integer>
// (The Donation entity, and its ID type which is Integer)
public interface DonationRepository extends JpaRepository<Donation, Integer> {

    // Spring Data JPA automatically understands this!
    // It will create a query: "SELECT * FROM donations ORDER BY created_at DESC"
    List<Donation> findAllByOrderByCreatedAtDesc();
}