package com.matchme.controllers;


import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;


import com.matchme.services.ProfileService;
import com.matchme.dto.UserAboutMeDTO;
import com.matchme.entities.Profile;
import com.matchme.dto.UserBioDataDTO;
import com.matchme.dto.UserNamePictureDTO;
import com.matchme.dto.RegisterDTO;
import com.matchme.dto.UserPreferenceDTO;

import jakarta.validation.Valid;


@RestController
@RequestMapping("v1/api/users")
public class UserController {

    // Define your endpoints here
  @Autowired
    private ProfileService profileService;

    public UserController() {
        // Default constructor
    }
    //get About Me section of a user
    @ResponseStatus(HttpStatus.OK)
    @GetMapping("/{id}/profile")
    public Optional<UserAboutMeDTO> getUserAboutMe(@PathVariable Long id) {
        Optional<Profile> profile = profileService.getProfileById(id);
        return profile.map(UserAboutMeDTO::fromProfile);
    }

    //get Name and Picture section of a user
    
    @GetMapping("/{id}")
    public Optional<UserNamePictureDTO> getUserNamePicture(@PathVariable Long id) {
        return profileService.getProfileById(id)
                .map(UserNamePictureDTO::fromProfile);
    }
    //get Bio Data section of a user
    @ResponseStatus(HttpStatus.OK)
    @GetMapping("/{id}/bio")
    public Optional<UserBioDataDTO> getUserBioData(@PathVariable Long id) {
        return profileService.getProfileById(id)
                .map(UserBioDataDTO::fromProfile);
    }

    //get User Preferences section of a user
    @ResponseStatus(HttpStatus.OK)
    @PatchMapping("/{id}/preferences")
    public Optional<UserPreferenceDTO> updateUserPreferences(@PathVariable Long id, @Valid @RequestBody UserPreferenceDTO preferences) {
        profileService.updateUserPreferences(id, preferences);
        return profileService.getProfileById(id)
                .map(UserPreferenceDTO::fromProfile);
    }




}
