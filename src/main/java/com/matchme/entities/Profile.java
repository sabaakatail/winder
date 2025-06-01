package com.matchme.entities;


import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;

import java.time.LocalDate;

@Entity
public class Profile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
     private Long id;

    @NotBlank(message = "First or last name must not be blank")
    private String firstName;
    private String lastName;

    @NotNull(message = "Birth date must not be null")
    @Past(message = "Birth date must be in the past")
    private LocalDate birthDate;

    private String aboutMe;


    public Profile(String firstName, String lastName, LocalDate birthDate, String aboutMe){
        this.firstName=firstName;
        this.lastName=lastName;
        this.birthDate=birthDate;
        this.aboutMe=aboutMe;

    }

public Profile() {
        // Default constructor
    }
    public Long getId() {
        return id;
    }



    public String getFirstName() {
        return firstName;
    }


    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }


    public String getLastName() {
        return lastName;
    }


    public void setLastName(String lastName) {
        this.lastName = lastName;
    }


    public LocalDate getBirthDate() {
        return birthDate;
    }


    public void setBirthDate(LocalDate birthDate) {
        this.birthDate = birthDate;
    }


    public String getAboutMe() {
        return aboutMe;
    }


    public void setAboutMe(String aboutMe) {
        this.aboutMe = aboutMe;
    }
    
    
}
