package com.matchme.services;
import java.util.HashSet;
import java.util.Optional;

import com.matchme.exceptions.ResourceNotFoundException;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.matchme.entities.Profile;
import com.matchme.repositories.ProfileRepository;
import com.matchme.dto.RegisterDTO;
import com.matchme.dto.UserPreferenceDTO;

@Service
public class ProfileService {

    private final ProfileRepository profileRepository;

    // Constructor Injection (recommended)
    public ProfileService(ProfileRepository profileRepository){
        this.profileRepository = profileRepository;
    }

    // Create new Profile entity
    @Transactional
    public Profile createProfile(RegisterDTO registerDto, String hashedPassword) {
        Profile newProfile = new Profile();

        // Map fields from DTO to Entity
        newProfile.setFirstName(registerDto.getFirstName());
        newProfile.setLastName(registerDto.getLastName());
        newProfile.setEmail(registerDto.getEmail());
        newProfile.setPassword(hashedPassword);
        newProfile.setBirthDate(registerDto.getBirthDate());
        newProfile.setGender(registerDto.getGender());
        // Map own hiking attributes
        newProfile.setOwnExperienceLevel(registerDto.getOwnExperienceLevel());
        newProfile.setOwnPace(registerDto.getOwnPace());
        newProfile.setOwnRegion(registerDto.getOwnRegion());
        newProfile.setOwnHikeTypes(new HashSet<>(registerDto.getOwnHikeTypes()));
        newProfile.setOwnLanguages(new HashSet<>(registerDto.getOwnLanguages()));
        // Initialize preference fields as empty or null
        newProfile.setPreferredExperienceLevel(null);
        newProfile.setPreferredPace(null);
        newProfile.setPreferredRegion(null);
        newProfile.setPreferredHikeTypes(new HashSet<>());
        newProfile.setPreferredLanguages(new HashSet<>());
        // Set default values for a new profile
        newProfile.setAboutMe(null);
        newProfile.setProfilePictureUrl("URL/path/to/the/default_placeholder_image.png");
        newProfile.setProfileCompleted(false);
        // Save the entity
        return profileRepository.save(newProfile);
    }

    // Retrieve a profile by ID, throw ResourceNotFoundException if no profile is found
    public Profile getProfileById(Long id) {
        return profileRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found with id: " + id));
    }


    // Update user preferences
    @Transactional
    public void updateUserPreferences(Long id, UserPreferenceDTO preferences) {
        Profile profile = profileRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Profile not found with ID: " + id));
        profile.setPreferredExperienceLevel(preferences.getPreferredExperienceLevel());
        profile.setPreferredPace(preferences.getPreferredPace());
        profile.setPreferredRegion(preferences.getPreferredRegion());
        profile.setPreferredLanguages(preferences.getPreferredLanguages());
        profile.setPreferredHikeTypes(preferences.getPreferredHikeTypes());
        profileRepository.save(profile);
    }

    // Will add other profile management methods here

}


