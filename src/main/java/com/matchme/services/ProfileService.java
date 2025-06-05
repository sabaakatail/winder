package com.matchme.services;
import java.util.HashSet;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.matchme.entities.Profile;
import com.matchme.repositories.ProfileRepository;
import com.matchme.dto.RegisterUserDTO;

@Service
public class ProfileService {

    private final ProfileRepository profileRepository;
    private final PasswordEncoder passwordEncoder;

    // Constructor Injection (recommended)
    public ProfileService(ProfileRepository profileRepository, PasswordEncoder passwordEncoder){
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




    //Get by ID
    public Optional<Profile> getProfileById(Long id) {
        return profileRepository.findById(id);
    }
    
    //add a new profile
    public Profile addProfile(Profile profile) {
        return profileRepository.save(profile);
    }
    
    //create profile from RegisterUserDTO
    public Profile createProfileFromRegisterDTO(RegisterUserDTO dto) {
        Profile profile = new Profile();
        profile.setFirstName(dto.getFirstName());
        profile.setLastName(dto.getLastName());
        profile.setEmail(dto.getEmail());
        profile.setPassword(dto.getPassword());
        profile.setBirthDate(dto.getBirthDate());
        profile.setGender(dto.getGender());
        profile.setOwnExperienceLevel(dto.getOwnExperienceLevel());
        profile.setOwnPace(dto.getOwnPace());
        profile.setOwnRegion(dto.getOwnRegion());
        profile.setOwnLanguages(dto.getOwnLanguages());
        profile.setOwnHikeTypes(dto.getOwnHikeTypes());
        return profile;
    }
}
