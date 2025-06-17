package com.matchme.dto;

import java.time.LocalDate;

import com.matchme.entities.Profile;
import com.matchme.enums.Gender;

public class MyAboutMeDTO extends UserAboutMeDTO {
    private final String email;

    public MyAboutMeDTO(LocalDate birthDate, Gender gender, String aboutMe, String email) {
        super(birthDate, gender, aboutMe);
        this.email = email;
    }

    public String getEmail() {
        return email;
    }

    public void setBirthDate(LocalDate birthDate) {
        super.setBirthDate(birthDate);
    }

    public void setGender(Gender gender) {
        super.setGender(gender);
    }

    public void setAboutMe(String aboutMe) {
        super.setAboutMe(aboutMe);
    }

    public static MyAboutMeDTO fromProfile(Profile profile) {
        return new MyAboutMeDTO(
            profile.getBirthDate(),
            profile.getGender(),
            profile.getAboutMe(),
            profile.getEmail()
        );
    }
}
