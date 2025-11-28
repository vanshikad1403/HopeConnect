document.addEventListener('DOMContentLoaded', () => {

    // Get the HTML elements
    const requestForm = document.getElementById('request-form');
    const donationNameEl = document.getElementById('donation-name');
    const donationCategoryEl = document.getElementById('donation-category');
    const donationIdInput = document.getElementById('donationId');

    // --- 1. Get the Donation ID from the URL ---
    // (e.g., from "request.html?id=5")
    const urlParams = new URLSearchParams(window.location.search);
    const donationId = urlParams.get('id');

    // If there's no ID, we can't do anything
    if (!donationId) {
        document.querySelector('.form-section').innerHTML = "<h2>Error</h2><p>No donation ID provided. Please go back and try again.</p>";
        return;
    }

    // Put the ID into the hidden form field
    donationIdInput.value = donationId;

    // --- 2. Fetch the details for this one donation ---
    // We use the new GET /api/donations/{id} endpoint
    async function fetchDonationDetails() {
        try {
            // Use the ID from the URL to fetch the donation
            const response = await fetch(`/api/donations/${donationId}`);
            if (!response.ok) {
                throw new Error('Donation not found');
            }
            const donation = await response.json();

            // Fill in the placeholder card on the page
            donationNameEl.textContent = `${donation.name}'s Donation`;
            donationCategoryEl.textContent = donation.category;

        } catch (error) {
            console.error('Error fetching donation details:', error);
            donationNameEl.textContent = "Error loading donation details";
            donationCategoryEl.textContent = "";
        }
    }

    // Run the fetch function as soon as the page loads
    fetchDonationDetails();

    // --- 3. Handle the Form Submission ---
    if (requestForm) {
        requestForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Stop the page from reloading

            const submitButton = requestForm.querySelector('button[type="submit"]');
            submitButton.disabled = true;
            submitButton.textContent = "Submitting...";

            // 1. Get all the data from the form
            const formData = new FormData(requestForm);
            const requestData = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                address: formData.get('address'),
                description: formData.get('description'),
            };

            // 2. Send data to the backend
            // We use the new POST /api/donations/{id}/request endpoint
            try {
                const response = await fetch(`/api/donations/${donationId}/request`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(requestData),
                });

                if (!response.ok) {
                    throw new Error('Failed to submit request');
                }

                // 3. Show a success message
                document.querySelector('.form-section').innerHTML = `
                    <h2>Request Submitted!</h2>
                    <p>Your request has been sent. The donor will be in touch with you soon.</p>
                    <a href="listings.html" class="btn btn-primary">Back to Donations</a>
                `;

            } catch (error) {
                console.error('Error submitting request:', error);
                alert('There was an error submitting your request. Please try again.');
                submitButton.disabled = false;
                submitButton.textContent = "Submit Request";
            }
        });
    }
});