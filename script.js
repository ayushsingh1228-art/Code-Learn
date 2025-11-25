/* script.js */

document.addEventListener('DOMContentLoaded', function() {
    
    /* --- REGISTRATION FORM VALIDATION --- */
    // Identifies the form by ID
    const regForm = document.getElementById('regForm');
    
    if (regForm) {
        regForm.addEventListener('submit', function(event) {
            // Prevent the default form submission
            event.preventDefault();
            
            // List of required field IDs
            const requiredFields = ['fname', 'lname', 'email', 'phone', 'dob', 'education', 'course'];
            let isValid = true;
            let firstEmptyField = null;

            // Loop through each required field
            requiredFields.forEach(function(id) {
                const field = document.getElementById(id);
                if (field) {
                    // Reset error state
                    field.classList.remove('input-error');
                    
                    // Check if empty
                    if (field.value.trim() === "") {
                        isValid = false;
                        field.classList.add('input-error'); // Adds red border & shake animation
                        
                        // Capture the first empty field to focus on it later
                        if(!firstEmptyField) firstEmptyField = field;
                    }
                }
            });

            // Validate Checkbox
            const terms = document.getElementById('terms');
            const termsContainer = document.querySelector('.checkbox-wrapper');
            
            if (terms && !terms.checked) {
                isValid = false;
                termsContainer.style.border = "1px solid #e74c3c"; // Highlight the box
            } else if (terms) {
                termsContainer.style.border = "none";
            }

            // Final Decision
            if (!isValid) {
                // The requested alert
                alert("Please fill out all required fields and agree to the terms before registering.");
                if(firstEmptyField) firstEmptyField.focus();
            } else {
                // Success
                const btn = regForm.querySelector('.submit-btn');
                const originalText = btn.innerText;
                btn.innerText = "Processing...";
                
                setTimeout(() => {
                    alert("Registration Successful! Welcome to CodeLearn.");
                    regForm.reset();
                    btn.innerText = originalText;
                }, 500);
            }
        });
    }

    /* --- CONTACT FORM VALIDATION --- */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const requiredFields = ['cName', 'cEmail', 'cSubject', 'cMessage'];
            let isValid = true;
            let firstEmptyField = null;

            requiredFields.forEach(function(id) {
                const field = document.getElementById(id);
                field.classList.remove('input-error');
                if (field.value.trim() === "") {
                    isValid = false;
                    field.classList.add('input-error');
                    if(!firstEmptyField) firstEmptyField = field;
                }
            });

            if (!isValid) {
                alert("Please fill in all fields to send a message.");
                if(firstEmptyField) firstEmptyField.focus();
            } else {
                alert("Message Sent! We will contact you shortly.");
                contactForm.reset();
            }
        });
    }
});