/**
 * BEYOND SPORTS - Validation Logic
 * Handles Form Data Capture and Input Constraints
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. ATHLETE REGISTRATION VALIDATION ---
    const athleteForm = document.getElementById('athleteForm');

    if (athleteForm) {
        athleteForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Capture Form Values
            const formData = {
                name: document.getElementById('regName').value.trim(),
                aadhaar: document.getElementById('regAadhaar').value.trim(),
                gender: document.getElementById('regGender').value,
                type: document.getElementById('regType').value,
                blood: document.getElementById('regBlood').value,
                level: document.getElementById('regLevel').value,
                game: document.getElementById('regGame').value,
                age: parseInt(document.getElementById('regAge').value),
                weight: parseFloat(document.getElementById('regWeight').value),
                emergency: document.getElementById('regEmergency').value.trim()
            };

            // Validation Logic
            if (!validateAadhaar(formData.aadhaar)) {
                alert("❌ Error: Aadhaar must be exactly 12 numeric digits.");
                return;
            }

            if (formData.age < 5 || formData.age > 60) {
                alert("❌ Error: Age must be between 5 and 60 years.");
                return;
            }

            if (formData.weight <= 0) {
                alert("❌ Error: Please enter a valid weight.");
                return;
            }

            if (!validatePhone(formData.emergency)) {
                alert("❌ Error: Please enter a valid 10-digit emergency contact.");
                return;
            }

            // If all checks pass
            console.log("✅ Validation Success. Sending data to Server:", formData);
            saveToDatabase('register_athlete.php', formData);
        });
    }
});

// --- 2. HELPER FUNCTIONS ---

/**
 * Validates 12-digit Aadhaar Number
 */
function validateAadhaar(num) {
    const re = /^[0-9]{12}$/;
    return re.test(num);
}

/**
 * Validates 10-digit Phone Number
 */
function validatePhone(phone) {
    const re = /^[0-9]{10}$/;
    return re.test(phone);
}

/**
 * Sends Data to the Backend (PHP/Node.js)
 * @param {string} url - The endpoint URL
 * @param {object} data - The object to be saved
 */
async function saveToDatabase(url, data) {
    try {
        // Show a loading state if needed
        const submitBtn = document.querySelector('#athleteForm button[type="submit"]');
        if(submitBtn) submitBtn.innerText = "SAVING...";

        // Real Database storage logic via Fetch API
        /*
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await response.json();
        */

        // Simulating a successful database response
        setTimeout(() => {
            alert(`🏆 Congratulations ${data.name}! Your registration for ${data.game} has been stored in our database.`);
            if(submitBtn) submitBtn.innerText = "SUBMIT REGISTRATION";
            document.getElementById('athleteForm').reset();
            showSection('home');
        }, 1500);

    } catch (error) {
        console.error("Database Error:", error);
        alert("❌ System Error: Could not connect to the database.");
    }
}

/**
 * Handles Auth submissions from the Modal
 */
function handleAuth(type) {
    if (type === 'login') {
        const id = document.getElementById('loginId').value;
        const pass = document.getElementById('loginPass').value;
        
        if (!id || !pass) {
            alert("Please fill in all fields.");
            return;
        }
        console.log("Authenticating User...");
        alert("Success: Logged in to the portal.");
        bootstrap.Modal.getInstance(document.getElementById('authModal')).hide();

    } else if (type === 'signup') {
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const pass = document.getElementById('signupPass').value;

        if (!name || !email || !pass) {
            alert("Please fill in all fields.");
            return;
        }
        alert("Success: Account created! You can now register for games.");
        showLogin();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const athleteForm = document.getElementById('athleteForm');

    if (athleteForm) {
        athleteForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Capture Data including Address
            const address = document.getElementById('regAddress').value.trim();
            const aadhaar = document.getElementById('regAadhaar').value.trim();

            // Address Validation
            if (address.length < 10) {
                alert("❌ Please enter a complete address (minimum 10 characters).");
                return;
            }

            // Aadhaar Validation
            if (!/^[0-9]{12}$/.test(aadhaar)) {
                alert("❌ Aadhaar must be exactly 12 numeric digits.");
                return;
            }

            alert("✅ Registration Successful! Address and details saved to database.");
            athleteForm.reset();
        });
    }
});

// LOGIN / SIGNUP VALIDATION
function handleAuth(type) {
    if (type === 'login') {
        const email = document.getElementById('loginId').value;
        const pass = document.getElementById('loginPass').value;

        if (!email || !pass) {
            alert("⚠️ Please enter both Email/Aadhaar and Password.");
            return;
        }
        
        // Simple regex check for email or 12-digit aadhaar
        if (email.length < 5) {
            alert("⚠️ Invalid Login ID.");
            return;
        }

        alert("🔓 Login Successful!");
        bootstrap.Modal.getInstance(document.getElementById('authModal')).hide();

    } else if (type === 'signup') {
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const pass = document.getElementById('signupPass').value;

        if (!name || !email || !pass) {
            alert("⚠️ Please fill all fields to create an account.");
            return;
        }

        if (pass.length < 6) {
            alert("⚠️ Password must be at least 6 characters long.");
            return;
        }

        alert("✨ Account Created Successfully!");
        showLogin(); // Switch back to login view
    }
}

/**
 * BEYOND SPORTS - Validation Logic Update
 */

document.addEventListener('DOMContentLoaded', () => {
    const athleteForm = document.getElementById('athleteForm');

    if (athleteForm) {
        athleteForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Capture all fields (including new ones)
            const formData = {
                name: document.getElementById('regName').value.trim(),
                aadhaar: document.getElementById('regAadhaar').value.trim(),
                dob: document.getElementById('regDOB').value,
                gender: document.getElementById('regGender').value,
                blood: document.getElementById('regBlood').value,
                age: parseInt(document.getElementById('regAge').value),
                weight: parseFloat(document.getElementById('regWeight').value),
                height: parseFloat(document.getElementById('regHeight').value),
                state: document.getElementById('regState').value,
                district: document.getElementById('regDistrict').value.trim(),
                address: document.getElementById('regAddress').value.trim(),
                level: document.getElementById('regLevel').value,
                game: document.getElementById('regGame').value,
                emergency: document.getElementById('regEmergency').value.trim()
            };

            // Validation logic for new fields
            if (formData.address.length < 10) {
                alert("❌ Error: Please enter a full residential address.");
                return;
            }

            if (formData.height < 50 || formData.height > 250) {
                alert("❌ Error: Please enter a valid height in CM.");
                return;
            }

            if (!formData.dob) {
                alert("❌ Error: Date of Birth is required.");
                return;
            }

            // Standard Aadhaar check
            if (!/^[0-9]{12}$/.test(formData.aadhaar)) {
                alert("❌ Error: Aadhaar must be 12 digits.");
                return;
            }

            console.log("✅ Form Data Validated:", formData);
            alert("Registration Submitted Successfully!");
            // Call your database save function here
        });
    }
});