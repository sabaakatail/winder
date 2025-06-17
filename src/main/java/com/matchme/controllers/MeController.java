package com.matchme.controllers;

import com.matchme.dto.*;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

<<<<<<< HEAD
=======
import com.matchme.dto.MyAboutMeDTO;
import com.matchme.dto.UserBioDataDTO;
import com.matchme.dto.UserNamePictureDTO;
import com.matchme.dto.UserPreferenceDTO;
>>>>>>> 66c2faa (email address in aboutme)
import com.matchme.entities.Profile;
import com.matchme.services.ProfileService;

import static com.matchme.utils.SecurityUtils.getCurrentUserId;

@RestController
@RequestMapping("/v1/api/me")
public class MeController {
    
    @Autowired
    private ProfileService profileService;


    public MeController() {
        // Default constructor
    }

    //which is a shortcut to /users/{id} for the authenticated user.
    @GetMapping("/")
    public NamePictureResponseDTO getCurrentUserNamePicture() {
        Long userId = getCurrentUserId();
        Profile profile = profileService.getProfileById(userId);
        return NamePictureResponseDTO.fromProfile(profile);
    }

    //AboutMe section of the authenticated user
    @GetMapping("/profile")
    public MyAboutMeDTO getCurrentUserAboutMe() {
        Long userId = getCurrentUserId();
        Profile profile = profileService.getProfileById(userId);
        return MyAboutMeDTO.fromProfile(profile);
    }
    //BioData section of the authenticated user
    @GetMapping("/bio")
    public BioDataResponseDTO getCurrentUserBio() {
        Long userId = getCurrentUserId();
        Profile profile = profileService.getProfileById(userId);
        return BioDataResponseDTO.fromProfile(profile);
    }

    // Preferences section of the authenticated user
    @GetMapping("/preferences")
    public PreferenceResponseDTO getCurrentUserPreferences() {
        Long userId = getCurrentUserId();
        Profile profile = profileService.getProfileById(userId);
        return PreferenceResponseDTO.fromProfile(profile);
    }

    @PutMapping("/preferences")
    public PreferenceResponseDTO updateCurrentUserPreferences(@RequestBody UserPreferenceDTO preferences) {
        Long userId = getCurrentUserId();
        Profile profile = profileService.updateUserPreferences(userId, preferences);
        return PreferenceResponseDTO.fromProfile(profile);
    }

    @PutMapping("/")
    public NamePictureResponseDTO updateCurrentUserNamePicture(@Valid @RequestBody UserNamePictureDTO userNamePictureDTO) {
        Long userId = getCurrentUserId();
        Profile profile = profileService.updateUserNamePicture(userId, userNamePictureDTO);
        return NamePictureResponseDTO.fromProfile(profile);
    }

    @PutMapping("/bio")
    public BioDataResponseDTO updateCurrentUserBio(@Valid @RequestBody UserBioDataDTO userBioDataDTO) {
        Long userId = getCurrentUserId();
        Profile profile = profileService.updateUserBio(userId, userBioDataDTO);
        return BioDataResponseDTO.fromProfile(profile);
    }

    @PutMapping("/profile")
<<<<<<< HEAD
    public UserAboutMeDTO updateCurrentUserAboutMe(@Valid @RequestBody UserAboutMeDTO userAboutMeDTO) {
=======
    public MyAboutMeDTO updateCurrentUserAboutMe(@RequestBody MyAboutMeDTO myAboutMeDTO) {
>>>>>>> 66c2faa (email address in aboutme)
        Long userId = getCurrentUserId();
        Profile profile = profileService.updateUserAboutMe(userId, myAboutMeDTO);
        return MyAboutMeDTO.fromProfile(profile);
    }
    //TODO: disable the email field in React, so it cannot be changed by the user

    //Add method for password and email change
}