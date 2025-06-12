package com.matchme.controllers;

import com.matchme.services.CustomUserDetails;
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
    private Long getCurrentUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        // The principal is our CustomUserDetails object
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        // Return the ID directly from the in-memory object
        return userDetails.getId();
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
        Profile profile = profileService.updateUserPreferences(userId, preferences);
        return UserPreferenceDTO.fromProfile(profile);
    }

    @PutMapping("/")
    public UserNamePictureDTO updateCurrentUserNamePicture(@RequestBody UserNamePictureDTO userNamePictureDTO) {
        Long userId = getCurrentUserId();
        Profile profile = profileService.updateUserNamePicture(userId, userNamePictureDTO);
        return UserNamePictureDTO.fromProfile(profile);
    }

    @PutMapping("/bio")
    public UserBioDataDTO updateCurrentUserBio(@RequestBody UserBioDataDTO userBioDataDTO) {
        Long userId = getCurrentUserId();
        Profile profile = profileService.updateUserBio(userId, userBioDataDTO);
        return UserBioDataDTO.fromProfile(profile);
    }

    @PutMapping("/profile")
    public UserAboutMeDTO updateCurrentUserAboutMe(@RequestBody UserAboutMeDTO userAboutMeDTO) {
        Long userId = getCurrentUserId();
        Profile profile = profileService.updateUserAboutMe(userId, userAboutMeDTO);
        return UserAboutMeDTO.fromProfile(profile);
    }

    //Add method for password and email change
}