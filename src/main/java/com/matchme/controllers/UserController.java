package com.matchme.controllers;


import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


import com.matchme.services.ProfileService;
import com.matchme.dto.UserAboutMeDTO;
import com.matchme.entities.Profile;
import com.matchme.dto.UserBioDataDTO;
import com.matchme.dto.UserNamePictureDTO;
import com.matchme.dto.RegisterUserDTO;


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
    @GetMapping("/{id}/profile")
    public Optional<UserAboutMeDTO> getUserAboutMe(@PathVariable Long id) {
        Optional<Profile> profile = profileService.getProfileById(id);

        return profile.map(UserAboutMeDTO::fromProfile);
    }

    // /users/{id} - returns user's name and profile picture
    @GetMapping("/{id}")
    public Optional<UserNamePictureDTO> getUserNamePicture(@PathVariable Long id) {
        return profileService.getProfileById(id)
                .map(UserNamePictureDTO::fromProfile);
    }

    // /users/{id}/bio - returns user's biographical data
    @GetMapping("/{id}/bio")
    public Optional<UserBioDataDTO> getUserBioData(@PathVariable Long id) {
        return profileService.getProfileById(id)
                .map(UserBioDataDTO::fromProfile);
    }

    // Register a new user
    @PostMapping("/register")
    public Profile registerUser(@RequestBody RegisterUserDTO registerUserDTO) {
        Profile profile = profileService.createProfileFromRegisterDTO(registerUserDTO);
        return profileService.addProfile(profile);
    }

}
