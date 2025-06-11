package com.matchme.dto;

import java.time.LocalDate;

import com.matchme.entities.Profile;
import com.matchme.enums.Gender;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;

public class UserAboutMeDTO {
    @NotBlank(message = "First name must not be blank")
    private String firstName;
    @NotBlank(message = "Last name must not be blank")
    private String lastName;
    @NotNull(message = "Birth date must not be null")
    @Past(message = "Birth date must be in the past")
    private LocalDate birthDate;
    @NotNull(message = "Gender must not be null")
    private Gender gender;
    private String aboutMe;
    // DO WE need email? 

    public UserAboutMeDTO(String firstName, String lastName, LocalDate birthDate, Gender gender, String aboutMe) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.birthDate = birthDate;
        this.gender = gender;
        this.aboutMe = aboutMe;
    }

    public static UserAboutMeDTO fromProfile(Profile profile) {
        return new UserAboutMeDTO(
            profile.getFirstName(),
            profile.getLastName(),
            profile.getBirthDate(),
            profile.getGender(),
            profile.getAboutMe()
        );
    }

    public String getFirstName() {
        return firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public LocalDate getBirthDate() {
        return birthDate;
    }

    public Gender getGender() {
        return gender;
    }

    public String getAboutMe() {
        return aboutMe;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public void setBirthDate(LocalDate birthDate) {
        this.birthDate = birthDate;
    }

    public void setGender(Gender gender) {
        this.gender = gender;
    }

    public void setAboutMe(String aboutMe) {
        this.aboutMe = aboutMe;
    }

   
}
