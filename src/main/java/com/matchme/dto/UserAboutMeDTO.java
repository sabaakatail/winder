package com.matchme.dto;

import com.matchme.entities.Profile;

public class UserAboutMeDTO {
    private String aboutMe;

    public UserAboutMeDTO(String aboutMe) {
        this.aboutMe = aboutMe;
    }

    public static UserAboutMeDTO fromProfile(Profile profile) {
        return new UserAboutMeDTO(profile.getAboutMe());
    }

    public String getAboutMe() {
        return aboutMe;
    }

    public void setAboutMe(String aboutMe) {
        this.aboutMe = aboutMe;
    }
}
