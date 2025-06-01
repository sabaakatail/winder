package com.matchme.services;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.matchme.entities.Profile;
import com.matchme.repositories.ProfileRepository;

@Service
public class ProfileService {

    @Autowired
    private ProfileRepository profileRepository;

    public ProfileService(){}

    //Get by ID
    public Optional<Profile> getProfileById(Long id) {
        return profileRepository.findById(id);
    }
    
    //add a new profile
    public Profile addProfile(Profile profile) {
        return profileRepository.save(profile);
    }
}
