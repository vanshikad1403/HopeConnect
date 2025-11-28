document.addEventListener('DOMContentLoaded', () => {

    // --- DONATION LISTINGS PAGE ---
    const listingsGrid = document.getElementById('listings-grid');
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');

    // This is the URL of your new Java backend
    const API_URL = 'http://localhost:8080/api/donations';

    // Store the donations we fetch from the API
    let allDonations = [];

    // Function to fetch donations from the backend
    async function fetchDonations() {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            allDonations = await response.json();
            displayDonations(allDonations);
        } catch (error) {
            console.error('Error fetching donations:', error);
            if (listingsGrid) {
                listingsGrid.innerHTML = '<p>Could not load donations. Is the backend server running?</p>';
            }
        }
    }

    // Function to display donations
    const displayDonations = (items) => {
        if (!listingsGrid) return;
        listingsGrid.innerHTML = ''; // Clear existing items

        if (items.length === 0) {
            listingsGrid.innerHTML = '<p>No donations found matching your criteria.</p>';
            return;
        }

        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card';
            // We use item.category, item.description, etc. to match the Java class
            card.innerHTML = `
                <img src="${getCategoryImage(item.category)}" alt="${item.category}" class="card-image">
                <div class="card-content">
                    <span class="card-category">${item.category}</span>
                    <h3>${item.name}'s Donation</h3>
                    <p>${item.description}</p>

                    <a href="request.html?id=${item.id}" class="btn btn-primary">
                        Request Item
                    </a>

                </div>
            `;
            listingsGrid.appendChild(card);
        });
    };

    // Helper function to get a placeholder image based on category
    function getCategoryImage(category) {
        // Use .toLowerCase() to make matching reliable
        const lowerCategory = category.toLowerCase();

        if (lowerCategory === 'food') {
            return 'https://images.unsplash.com/photo-1584964214227-147311197825?q=80&w=1887&auto.format&fit=crop';
        } else if (lowerCategory === 'clothes') {
            return 'https://media.istockphoto.com/id/1492815833/photo/vintage-theatrical-clothes-in-dressing-room.jpg?s=612x612&w=0&k=20&c=NmNUraqyUHN62LrLcEhiy33OZuYDq2p1NIQOs5FllqA=';
        } else if (lowerCategory === 'books') {
            return 'https://images.unsplash.com/photo-1550399105-c4db5fb85c18?q=80&w=2071&auto.format&fit=crop';
        } else if (lowerCategory === 'furniture') {
            return 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?q=80&w=1974&auto.format&fit=crop';
        } else {
            // A good default image
            return 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=2070&auto.format&fit=crop';
        }
    }

    // Function to filter donations (now uses the 'allDonations' array)
    const filterDonations = () => {
        if (!searchInput || !categoryFilter) return; // Make sure elements exist

        let filteredDonations = allDonations;
        const searchTerm = searchInput.value.toLowerCase();
        const category = categoryFilter.value;

        // Filter by search term
        if (searchTerm) {
            filteredDonations = filteredDonations.filter(item =>
                item.description.toLowerCase().includes(searchTerm) ||
                item.name.toLowerCase().includes(searchTerm)
            );
        }

        // Filter by category
        if (category !== 'all') {
            filteredDonations = filteredDonations.filter(item => item.category === category);
        }

        displayDonations(filteredDonations);
    };

    // Initial display and event listeners for filtering
    if (listingsGrid) {
        fetchDonations(); // Fetch data when the page loads
        if(searchInput) searchInput.addEventListener('input', filterDonations);
        if(categoryFilter) categoryFilter.addEventListener('change', filterDonations);
    }

    // --- DONATION FORM HANDLING ---
    const donationForm = document.getElementById('donation-form');
    if (donationForm) {
        donationForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Prevent default HTML form submission

            // 1. Get data from the form
            const formData = new FormData(donationForm);
            const donationData = {
                name: formData.get('name'),
                email: formData.get('email'),
                category: formData.get('category'),
                description: formData.get('description'),
            };

            // 2. Send data to the backend
            try {
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(donationData),
                });

                if (!response.ok) {
                    throw new Error('Failed to submit donation');
                }

                // 3. Show a success message
                const formSection = document.querySelector('.form-section');
                formSection.innerHTML = `
                    <h2>Thank You!</h2>
                    <p>Your donation has been listed successfully. We appreciate your generosity.</p>
                    <a href="listings.html" class="btn btn-primary">See All Donations</a>
                `;

            } catch (error) {
                console.error('Error submitting donation:', error);
                alert('There was an error submitting your donation. Please try again.');
            }
        });
    }
});