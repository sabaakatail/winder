package com.matchme.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.matchme.dto.UserAboutMeDTO;
import com.matchme.dto.UserBioDataDTO;
import com.matchme.dto.UserNamePictureDTO;
import com.matchme.dto.UserPreferenceDTO;
import com.matchme.entities.Profile;
import com.matchme.services.ProfileService;

@RestController
@RequestMapping("/v1/api/me")
public class MeController {
    
    @Autowired
    private ProfileService profileService;


    public MeController() {
        // Default constructor
    }

    // Helper method to get the current authenticated user's ID
    //can later change the ID to something else if we decide to use a different principal type
    private Long getCurrentUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return (Long) authentication.getPrincipal();
    }

    //which is a shortcut to /users/{id} for the authenticated user.
    @GetMapping("/")
    public UserNamePictureDTO getCurrentUserNamePicture() {
        Long userId = getCurrentUserId();
        Profile profile = profileService.getProfileById(userId);
        return UserNamePictureDTO.fromProfile(profile);
    }

    //AboutMe section of the authenticated user
    @GetMapping("/profile")
    public UserAboutMeDTO getCurrentUserAboutMe() {
        Long userId = getCurrentUserId();
        Profile profile = profileService.getProfileById(userId);
        return UserAboutMeDTO.fromProfile(profile);
    }
    //BioData section of the authenticated user
    @GetMapping("/bio")
    public UserBioDataDTO getCurrentUserBio() {
        Long userId = getCurrentUserId();
        Profile profile = profileService.getProfileById(userId);
        return UserBioDataDTO.fromProfile(profile);
    }

    // Preferences section of the authenticated user
    @GetMapping("/preferences")
    public UserPreferenceDTO getCurrentUserPreferences() {
        Long userId = getCurrentUserId();
        Profile profile = profileService.getProfileById(userId);
        return UserPreferenceDTO.fromProfile(profile);
    }

    @PutMapping("/preferences")
    public UserPreferenceDTO updateCurrentUserPreferences(@RequestBody UserPreferenceDTO preferences) {
        Long userId = getCurrentUserId();
        profileService.updateUserPreferences(userId, preferences); // all fields will be returned by the frontend
        Profile profile = profileService.getProfileById(userId);
        return UserPreferenceDTO.fromProfile(profile);
    }

    @PutMapping("/")
    public UserNamePictureDTO updateCurrentUserNamePicture(@RequestBody UserNamePictureDTO userNamePictureDTO) {
        Long userId = getCurrentUserId();
        profileService.updateUserNamePicture(userId, userNamePictureDTO);
        Profile profile = profileService.getProfileById(userId);
        return UserNamePictureDTO.fromProfile(profile);
    }

    @PutMapping("/bio")
    public UserBioDataDTO updateCurrentUserBio(@RequestBody UserBioDataDTO userBioDataDTO) {
        Long userId = getCurrentUserId();
        profileService.updateUserBio(userId, userBioDataDTO);
        Profile profile = profileService.getProfileById(userId);
        return UserBioDataDTO.fromProfile(profile);
    }

    @PutMapping("/profile")
    public UserAboutMeDTO updateCurrentUserAboutMe(@RequestBody UserAboutMeDTO userAboutMeDTO) {
        Long userId = getCurrentUserId();
        profileService.updateUserAboutMe(userId, userAboutMeDTO);
        Profile profile = profileService.getProfileById(userId);
        return UserAboutMeDTO.fromProfile(profile);
    }

    //Add method for password and email change
}