package com.matchme.dto;

import jakarta.validation.constraints.NotBlank;

public class UserNamePictureDTO {
    @NotBlank(message = "First name must not be blank")
    private String firstName;
    @NotBlank(message = "Last name must not be blank")
    private String lastName;
    
    private String profilePictureUrl;

    public UserNamePictureDTO(String firstName, String lastName, String profilePictureUrl) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.profilePictureUrl = profilePictureUrl;
    }

    public static UserNamePictureDTO fromProfile(com.matchme.entities.Profile profile) {
        return new UserNamePictureDTO(
            profile.getFirstName(),
            profile.getLastName(),
            profile.getProfilePictureUrl()
        );
    }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public String getProfilePictureUrl() { return profilePictureUrl; }
    public void setProfilePictureUrl(String profilePictureUrl) { this.profilePictureUrl = profilePictureUrl; }
}
