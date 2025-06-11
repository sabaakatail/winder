package com.matchme.services;

import com.matchme.dto.LoginDTO;
import com.matchme.dto.LoginResponseDTO;
import com.matchme.dto.RegisterDTO;
import com.matchme.entities.Profile;
import com.matchme.exceptions.ResourceNotFoundException;
import com.matchme.exceptions.UserAlreadyExistException;
import com.matchme.repositories.ProfileRepository;
import jakarta.transaction.Transactional;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    private final ProfileRepository profileRepository;
    private final PasswordEncoder passwordEncoder;
    private final ProfileService profileService;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthService(ProfileRepository profileRepository, PasswordEncoder passwordEncoder, ProfileService profileService, AuthenticationManager authenticationManager, JwtService jwtService) {
        this.profileRepository = profileRepository;
        this.passwordEncoder = passwordEncoder;
        this.profileService = profileService;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    @Transactional // Ensure the entire registration process is a single transaction
    // Register a new user, handle email uniqueness check and password hashing
    // Delegate the profile creation to ProfileService
    public Profile register(RegisterDTO registerDto) {
        // 1. Check if email already exists
        Optional<Profile> existingProfile = profileRepository.findByEmail(registerDto.getEmail());
        if (existingProfile.isPresent()) {
            throw new UserAlreadyExistException("Email already exists: " + registerDto.getEmail());
        }
        // 2. Hash the plain-text password
        String hashedPassword = passwordEncoder.encode(registerDto.getPassword());

        /* 3. Delegate the actual creation of the Profile entity to the ProfileService
              Pass the original DTO (for profile data) and the hashed password */
        return profileService.createProfile(registerDto, hashedPassword);
    }

    // Authenticate a user and return a JWT upon successful login
    public LoginResponseDTO login (LoginDTO loginDto) {
        // 1. Authenticate using Spring Security's manager
        Authentication authentication = authenticationManager.authenticate(
                // Will automatically throw an AuthenticationException for login failure
                new UsernamePasswordAuthenticationToken(loginDto.getEmail(), loginDto.getPassword())
        );
        // 2. Set the successful authentication in the Security Context
        SecurityContextHolder.getContext().setAuthentication(authentication);

        // 3. Fetch the user's profile to get details for the response
        Profile userProfile = profileRepository.findByEmail(loginDto.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User profile not found after authentication for email: " + loginDto.getEmail()));
        // 4. Call (currently stubbed) JwtService to create a token for this user
        String token = jwtService.generateToken(userProfile);
        // 5. Create and return the LoginResponse DTO
        return new LoginResponseDTO(
                token,
                userProfile.getId(),
                userProfile.getFirstName()
        );
    }

}
