package com.matchme.services;
import java.util.HashSet;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.matchme.entities.Profile;
import com.matchme.repositories.ProfileRepository;
import com.matchme.dto.RegisterDTO;

@Service
public class ProfileService {

    private final ProfileRepository profileRepository;

    // Constructor Injection (recommended)
    public ProfileService(ProfileRepository profileRepository){
        this.profileRepository = profileRepository;
    }


    //Get by ID
    public Optional<Profile> getProfileById(Long id) {
        return profileRepository.findById(id);
    }


}
