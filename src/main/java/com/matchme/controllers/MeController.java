package com.matchme.controllers;

import com.matchme.dto.*;
import com.matchme.services.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.matchme.dto.MyAboutMeResponseDTO;
import com.matchme.dto.UserBioDataDTO;
import com.matchme.dto.UserNamePictureDTO;
import com.matchme.dto.UserPreferenceDTO;
import com.matchme.entities.Profile;
import com.matchme.services.ProfileService;

import static com.matchme.utils.SecurityUtils.getCurrentUserId;

@RestController
@RequestMapping("/v1/api/me")
public class MeController {
    
    @Autowired
    private ProfileService profileService;
    @Autowired
    private AuthService authService;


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
    public MyAboutMeResponseDTO getCurrentUserAboutMe() {
        Long userId = getCurrentUserId();
        Profile profile = profileService.getProfileById(userId);
        return MyAboutMeResponseDTO.fromProfile(profile);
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
    public UserAboutMeResponseDTO updateCurrentUserAboutMe(@Valid @RequestBody UserAboutMeDTO userAboutMeDTO) {
        Long userId = getCurrentUserId();
        Profile profile = profileService.updateUserAboutMe(userId, userAboutMeDTO);
        return UserAboutMeResponseDTO.fromProfile(profile);
    }

    @PutMapping("/email")
    public ResponseEntity<Void> updateMyEmail(@Valid @RequestBody UpdateEmailDTO updateEmailDTO) {
        Long userId = getCurrentUserId();
        authService.updateUserEmail(userId, updateEmailDTO);
        // Return 204 No Content to signal success without a body
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/password")
    public ResponseEntity<Void> updateMyPassword(@Valid @RequestBody UpdatePasswordDTO updatePasswordDTO) {
        Long userId = getCurrentUserId();
        authService.updateUserPassword(userId, updatePasswordDTO);
        return ResponseEntity.noContent().build();
    }
    // TODO: Frontend part should:
    //  1. Clear the JWT and any user data
    //  2. Clear the user state
    //  3. Redirect the user to login again
    //  4. Display a success message explaining why they were logged out
}