-- 1. Create the Database
CREATE DATABASE IF NOT EXISTS BeyondSportsDB;
USE BeyondSportsDB;

-- 2. Users Table
-- Stores login credentials for athletes or coaches
CREATE TABLE IF NOT EXISTS Users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('athlete', 'admin', 'coach') DEFAULT 'athlete',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Athletes Table
-- Stores personal, physical, and residential details linked to a user account
CREATE TABLE IF NOT EXISTS Athletes (
    athlete_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    aadhaar_num CHAR(12) UNIQUE NOT NULL,
    dob DATE NOT NULL,                                   -- Added for Birth Date
    gender ENUM('Male (Boys)', 'Female (Girls)', 'Third Gender') NOT NULL,
    blood_group ENUM('A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'),
    age INT NOT NULL,
    weight_kg DECIMAL(5,2),
    height_cm DECIMAL(5,2),                              -- Added for Height
    state VARCHAR(50) NOT NULL,                          -- Added for Resident State
    district VARCHAR(50) NOT NULL,                       -- Added for Resident District
    address TEXT NOT NULL,                               -- Added for Full Address
    emergency_contact CHAR(10) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
);

-- 4. Tournaments Table
-- Stores the list of available games (Indoor/Outdoor)
CREATE TABLE IF NOT EXISTS Tournaments (
    tournament_id INT PRIMARY KEY AUTO_INCREMENT,
    game_name VARCHAR(100) NOT NULL,
    game_type ENUM('Indoor', 'Outdoor') NOT NULL,
    competition_level ENUM('District Level', 'State Level') NOT NULL,
    location VARCHAR(255),
    event_date DATE,
    status ENUM('Upcoming', 'Ongoing', 'Completed') DEFAULT 'Upcoming'
);

-- 5. Registrations Table
-- Links an athlete to a specific tournament
CREATE TABLE IF NOT EXISTS Registrations (
    registration_id INT PRIMARY KEY AUTO_INCREMENT,
    athlete_id INT,
    tournament_id INT,
    participation_type ENUM('Individual', 'Team Event') NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    payment_status ENUM('Pending', 'Paid', 'Waived') DEFAULT 'Pending',
    FOREIGN KEY (athlete_id) REFERENCES Athletes(athlete_id) ON DELETE CASCADE,
    FOREIGN KEY (tournament_id) REFERENCES Tournaments(tournament_id) ON DELETE CASCADE
);