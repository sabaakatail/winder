package com.matchme.controllers;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;


import com.matchme.services.ProfileService;
import com.matchme.dto.UserAboutMeDTO;
import com.matchme.entities.Profile;
import com.matchme.dto.UserBioDataDTO;
import com.matchme.dto.UserNamePictureDTO;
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
    public UserAboutMeDTO getUserAboutMe(@PathVariable Long id) {
        Profile profile = profileService.getProfileById(id);
        return UserAboutMeDTO.fromProfile(profile);
    }

    //get Name and Picture section of a user
    @GetMapping("/{id}")
    public UserNamePictureDTO getUserNamePicture(@PathVariable Long id) {
        Profile profile = profileService.getProfileById(id);
        return UserNamePictureDTO.fromProfile(profile);
    }
    //get Bio Data section of a user
    @ResponseStatus(HttpStatus.OK)
    @GetMapping("/{id}/bio")
    public UserBioDataDTO getUserBioData(@PathVariable Long id) {
        Profile profile = profileService.getProfileById(id);
               return UserBioDataDTO.fromProfile(profile);
    }

    //get User Preferences section of a user
    @ResponseStatus(HttpStatus.OK)
    @PatchMapping("/{id}/preferences")
    public UserPreferenceDTO updateUserPreferences(@PathVariable Long id, @Valid @RequestBody UserPreferenceDTO preferences) {
        profileService.updateUserPreferences(id, preferences);
        Profile profile = profileService.getProfileById(id);
            return UserPreferenceDTO.fromProfile(profile);
    }




}
