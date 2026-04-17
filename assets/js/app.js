/**
 * BEYOND SPORTS - Core Application Logic
 * Handles Navigation, Dynamic Game Lists, and Auth UI
 */

// 1. DATABASE: 10 Indoor & 10 Outdoor Games
const sports = [
    // OUTDOOR GAMES
    { name: "Cricket T20", level: "State", loc: "Mumbai", date: "Sept 05", type: "Outdoor" },
    { name: "Football Cup", level: "District", loc: "Pune", date: "June 15", type: "Outdoor" },
    { name: "Athletics (100m)", level: "State", loc: "Nagpur", date: "May 20", type: "Outdoor" },
    { name: "Kabaddi League", level: "District", loc: "Kolhapur", date: "Oct 12", type: "Outdoor" },
    { name: "Archery Open", level: "State", loc: "Amravati", date: "July 02", type: "Outdoor" },
    { name: "Hockey Champ", level: "District", loc: "Nashik", date: "Nov 10", type: "Outdoor" },
    { name: "Kho-Kho Meet", level: "State", loc: "Satara", date: "Dec 05", type: "Outdoor" },
    { name: "Lawn Tennis", level: "District", loc: "Mumbai", date: "Jan 20", type: "Outdoor" },
    { name: "Volleyball Pro", level: "State", loc: "Aurangabad", date: "Feb 14", type: "Outdoor" },
    { name: "Basketball Dist.", level: "District", loc: "Nagpur", date: "March 11", type: "Outdoor" },

    // INDOOR GAMES
    { name: "Badminton Singles", level: "State", loc: "Nagpur", date: "June 10", type: "Indoor" },
    { name: "Table Tennis", level: "District", loc: "Pune", date: "July 12", type: "Indoor" },
    { name: "Chess Masters", level: "State", loc: "Mumbai", date: "Aug 05", type: "Indoor" },
    { name: "Boxing Selection", level: "District", loc: "Nagpur", date: "Aug 20", type: "Indoor" },
    { name: "Wrestling Meet", level: "State", loc: "Kolhapur", date: "Oct 15", type: "Indoor" },
    { name: "Judo Champ", level: "District", loc: "Nashik", date: "Sept 25", type: "Indoor" },
    { name: "Carrom State Open", level: "State", loc: "Amravati", date: "Dec 18", type: "Indoor" },
    { name: "Gymnastics Trials", level: "District", loc: "Mumbai", date: "Jan 05", type: "Indoor" },
    { name: "Fencing Trophy", level: "State", loc: "Pune", date: "Feb 22", type: "Indoor" },
    { name: "Weightlifting", level: "District", loc: "Nagpur", date: "March 30", type: "Indoor" }
];

// 2. NAVIGATION LOGIC
function showSection(sectionId) {
    // Hide all sections first
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(sec => sec.classList.add('d-none'));

    // Show the target section
    const target = document.getElementById(sectionId + 'Section');
    if (target) {
        target.classList.remove('d-none');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Auto-close mobile navbar after clicking a link
    const navbarCollapse = document.getElementById('navbarNav');
    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse);
        bsCollapse.hide();
    }
}

// 3. INITIALIZE GAMES & DROPDOWN
function initApp() {
    const gameContainer = document.getElementById('gameCardsContainer');
    const gameSelect = document.getElementById('regGame');

    if (gameContainer) {
        gameContainer.innerHTML = ""; 
        if (gameSelect) gameSelect.innerHTML = '<option value="" disabled selected>Select a Game</option>';

        sports.forEach(s => {
            // Create Game Cards
            gameContainer.innerHTML += `
                <div class="col-md-4 mb-4">
                    <div class="game-card h-100">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="badge ${s.type === 'Indoor' ? 'bg-primary' : 'bg-success'}">${s.type}</span>
                            <span class="text-info small fw-bold">${s.level}</span>
                        </div>
                        <h4 class="h5">${s.name}</h4>
                        <p class="small text-muted mb-3">📍 ${s.loc} | 📅 ${s.date}</p>
                        <button class="btn btn-sm btn-outline-info w-100" onclick="showSection('registration')">Register Now</button>
                    </div>
                </div>`;

            // Populate Registration Dropdown
            if (gameSelect) {
                const option = document.createElement("option");
                option.text = `${s.name} (${s.type})`;
                option.value = s.name;
                gameSelect.add(option);
            }
        });
    }
}

// 4. AUTHENTICATION UI (Login / Signup Toggle)
function showLogin() {
    const content = document.getElementById('authContent');
    if (!content) return;
    content.innerHTML = `
        <h3 class="mb-4 highlight">Athlete Login</h3>
        <div class="mb-3 text-start">
            <label class="small text-info">Email or User ID</label>
            <input type="text" id="loginId" class="form-control" placeholder="ENTER ID">
        </div>
        <div class="mb-4 text-start">
            <label class="small text-info">Password</label>
            <input type="password" id="loginPass" class="form-control" placeholder="••••••••">
        </div>
        <button class="btn-elite w-100 mb-3" onclick="handleAuth('login')">Sign In</button>
        <p class="small text-muted">New Athlete? <a href="javascript:void(0)" class="text-info" onclick="showSignup()">Create an Account</a></p>
    `;
}

function showSignup() {
    const content = document.getElementById('authContent');
    if (!content) return;
    content.innerHTML = `
        <h3 class="mb-4 highlight">Join Beyond Sports</h3>
        <div class="mb-3 text-start">
            <label class="small text-info">Full Name</label>
            <input type="text" id="signupName" class="form-control" placeholder="FULL NAME">
        </div>
        <div class="mb-3 text-start">
            <label class="small text-info">Email Address</label>
            <input type="email" id="signupEmail" class="form-control" placeholder="EMAIL">
        </div>
        <div class="mb-4 text-start">
            <label class="small text-info">Create Password</label>
            <input type="password" id="signupPass" class="form-control" placeholder="••••••••">
        </div>
        <button class="btn-elite w-100 mb-3" onclick="handleAuth('signup')">Create Account</button>
        <p class="small text-muted">Already have an account? <a href="javascript:void(0)" class="text-info" onclick="showLogin()">Login here</a></p>
    `;
}

// Placeholder for database connection logic
function handleAuth(type) {
    alert(type === 'login' ? "Attempting Login..." : "Attempting Registration...");
}

// Start the app when DOM is fully loaded
document.addEventListener('DOMContentLoaded', initApp);