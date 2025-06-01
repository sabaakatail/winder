package com.matchme.controllers;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.matchme.entities.Profile;
import com.matchme.services.ProfileService;

@RestController
@RequestMapping("v1/api/profiles")


public class ProfileController {
    @Autowired
    private ProfileService profileService;

    public ProfileController() {
        // Default constructor
    }

    //get profile by ID
    @GetMapping("/{id}")
    public Optional<Profile> getProfileById(@PathVariable Long id) {
        return profileService.getProfileById(id);
    }

    //add a new profile 
    @PostMapping
    public Profile addProfile(Profile profile) {
        return profileService.addProfile(profile);
    }
    
}
