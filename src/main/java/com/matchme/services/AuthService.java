package com.matchme.services;

import com.matchme.dto.RegisterDTO;
import com.matchme.entities.Profile;
import com.matchme.repositories.ProfileRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.Optional;

@Service
public class AuthService {

    private final ProfileRepository profileRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(ProfileRepository profileRepository, PasswordEncoder passwordEncoder) {
        this.profileRepository = profileRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Registers a new user, handle email existence check and password hashing
    public Profile register(RegisterDTO registerDto) {
        // Check if email already exists
        Optional<Profile> existingProfile = profileRepository.findByEmail(registerDto.getEmail());
        if (existingProfile.isPresent()) {
            throw new RuntimeException("Profile with this email already exists!");
            // throw new UserAlreadyExistException("Email already exists: " + registerDto.getEmail());
        }

        // Create new Profile entity
        Profile newProfile = new Profile();

        // Map fields from DTO to Entity
        newProfile.setFirstName(registerDto.getFirstName());
        newProfile.setLastName(registerDto.getLastName());
        newProfile.setEmail(registerDto.getEmail());
        newProfile.setBirthDate(registerDto.getBirthDate());
        newProfile.setGender(registerDto.getGender());
        newProfile.setOwnExperienceLevel(registerDto.getOwnExperienceLevel());
        newProfile.setOwnPace(registerDto.getOwnPace());
        newProfile.setOwnRegion(registerDto.getOwnRegion());
        newProfile.setOwnHikeTypes(new HashSet<>(registerDto.getOwnHikeTypes()));
        newProfile.setOwnLanguages(new HashSet<>(registerDto.getOwnLanguages()));

        // Hash the password
        String hashedPassword = passwordEncoder.encode(registerDto.getPassword());
        newProfile.setPassword(hashedPassword);

        // Set initial "preferred hike partner" attributes to null or empty sets
        newProfile.setPreferredExperienceLevel(null);
        newProfile.setPreferredPace(null);
        newProfile.setPreferredRegion(null);
        newProfile.setPreferredHikeTypes(new HashSet<>());
        newProfile.setPreferredLanguages(new HashSet<>());

        newProfile.setAboutMe(null);
        // Set default profile picture URL
        newProfile.setProfilePictureUrl("URL/path/to/the/default_placeholder_image.png");

        // Set default profile status
        newProfile.setProfileCompleted(false);

        // Save the entity
        return profileRepository.save(newProfile);
    }

}
