document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Stop the page from reloading the old way

            // 1. Get data from the form
            const formData = {
                name: document.getElementById('name').value,
                // We map your HTML id="number" to the Java field "mobileNumber"
                mobileNumber: document.getElementById('number').value,
                message: document.getElementById('message').value
            };

            // 2. Send data to the backend API
            try {
                const response = await fetch('http://localhost:8080/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData),
                });

                if (!response.ok) {
                    throw new Error('Failed to send message');
                }

                // 3. Success!
                alert("Message sent successfully! We will contact you soon.");
                contactForm.reset(); // Clear the form

            } catch (error) {
                console.error('Error:', error);
                alert('There was an error sending your message. Please try again.');
            }
        });
    }
});