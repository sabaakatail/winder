package com.matchme.services;

import com.matchme.dto.RegisterDTO;
import com.matchme.entities.Profile;
import com.matchme.repositories.ProfileRepository;
import jakarta.transaction.Transactional;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.Optional;

@Service
public class AuthService {

    private final ProfileRepository profileRepository;
    private final PasswordEncoder passwordEncoder;
    private final ProfileService profileService;

    public AuthService(ProfileRepository profileRepository, PasswordEncoder passwordEncoder, ProfileService profileService) {
        this.profileRepository = profileRepository;
        this.passwordEncoder = passwordEncoder;
        this.profileService = profileService;

    }

    @Transactional // Ensure the entire registration process is a single transaction
    // Registers a new user, handle email existence check and password hashing
    // Delegate the profile creation to ProfileService
    public Profile register(RegisterDTO registerDto) {
        // 1. Check if email already exists
        Optional<Profile> existingProfile = profileRepository.findByEmail(registerDto.getEmail());
        if (existingProfile.isPresent()) {
            throw new RuntimeException("Profile with this email already exists!");
            // throw new UserAlreadyExistException("Email already exists: " + registerDto.getEmail());
        }
        // 2. Hash the plain-text password
        String hashedPassword = passwordEncoder.encode(registerDto.getPassword());

        /* 3. Delegate the actual creation of the Profile entity to the ProfileService
              Pass the original DTO (for profile data) and the hashed password */
        return profileService.createProfile(registerDto, hashedPassword);
    }

}
