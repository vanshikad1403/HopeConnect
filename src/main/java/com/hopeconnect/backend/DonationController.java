package com.hopeconnect.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity; // <-- You need this import
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional; // <-- You need this import

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:8080") // Helps prevent CORS errors
public class DonationController {

    // Spring will automatically give us the repository you made
    @Autowired
    private DonationRepository donationRepository;

    // --- ADD THIS ---
    // This injects the new repository you just created
    @Autowired
    private RequestRepository requestRepository;


    /**
     * HANDLES: GET /api/donations
     * (This is your existing method, it's correct)
     */
    @GetMapping("/donations")
    public List<Donation> getAllDonations() {
        // This finds everything in your database and returns it
        return donationRepository.findAll();
    }

    /**
     * HANDLES: POST /api/donations
     * (This is your existing method, it's correct)
     */
    @PostMapping("/donations")
    public Donation addNewDonation(@RequestBody Donation newDonation) {
        // This saves the new donation to your database
        Donation savedDonation = donationRepository.save(newDonation);
        System.out.println("New donation saved to database: " + savedDonation.getName());
        return savedDonation;
    }

    // --- ADD THIS NEW METHOD ---

    /**
     * HANDLES: GET /api/donations/{id}
     * This gets a single donation's details. We need this for the request form.
     */
    @GetMapping("/donations/{id}")
    public ResponseEntity<Donation> getDonationById(@PathVariable Integer id) {
        // We use Integer to match your Donation.java class
        return donationRepository.findById(id)
                .map(ResponseEntity::ok) // If found, return 200 OK with the donation
                .orElse(ResponseEntity.notFound().build()); // If not found, return 404
    }

    // --- ADD THIS NEW METHOD ---

    /**
     * HANDLES: POST /api/donations/{id}/request
     * This saves a new request for a specific donation
     */
    @PostMapping("/donations/{id}/request")
    public ResponseEntity<Request> handleNewRequest(@PathVariable Integer id, @RequestBody Request requestDetails) {

        // 1. Find the donation they are requesting
        // We use Integer to match your Donation.java class
        Optional<Donation> optionalDonation = donationRepository.findById(id);

        if (optionalDonation.isEmpty()) {
            return ResponseEntity.notFound().build(); // Return 404 if no donation
        }

        // 2. Link the request to that donation
        requestDetails.setDonation(optionalDonation.get());

        // 3. Save the new request to the database
        Request savedRequest = requestRepository.save(requestDetails);

        return ResponseEntity.ok(savedRequest); // Return 200 OK with the saved request
    }
}