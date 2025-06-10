package com.matchme.services;

import com.matchme.entities.Profile;
import com.matchme.repositories.ProfileRepository;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

// This service acts as the bridge between Spring Security and our application's user data
@Service
public class AppUserDetailsService implements UserDetailsService {

    private final ProfileRepository profileRepository;

    public AppUserDetailsService(ProfileRepository profileRepository) {
        this.profileRepository = profileRepository;
    }

    // This method is called by Spring Security's AuthenticationManager to load user details
    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Profile userProfile = profileRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));
        // Convert our Profile entity into a Spring Security UserDetails object
        // The User object takes username, password, and a collection of authorities/roles
        return new User(
                userProfile.getEmail(),
                userProfile.getPassword(),
                // Simple approach for an application where all users have the same level of permission
                Collections.emptyList()
        );
    }
}
