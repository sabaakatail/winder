package com.matchme.dto;

import java.time.LocalDate;
import java.util.Set;
import com.matchme.enums.*;

public class RegisterUserDTO {
    private String firstName;
    private String lastName;
    private String email;
    private String password;
    private LocalDate birthDate;
    private Gender gender;
    private ExperienceLevel ownExperienceLevel;
    private Pace ownPace;
    private Region ownRegion;
    private Set<Language> ownLanguages;
    private Set<HikeType> ownHikeTypes;

    public RegisterUserDTO() {}

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public LocalDate getBirthDate() { return birthDate; }
    public void setBirthDate(LocalDate birthDate) { this.birthDate = birthDate; }
    public Gender getGender() { return gender; }
    public void setGender(Gender gender) { this.gender = gender; }
    public ExperienceLevel getOwnExperienceLevel() { return ownExperienceLevel; }
    public void setOwnExperienceLevel(ExperienceLevel ownExperienceLevel) { this.ownExperienceLevel = ownExperienceLevel; }
    public Pace getOwnPace() { return ownPace; }
    public void setOwnPace(Pace ownPace) { this.ownPace = ownPace; }
    public Region getOwnRegion() { return ownRegion; }
    public void setOwnRegion(Region ownRegion) { this.ownRegion = ownRegion; }
    public Set<Language> getOwnLanguages() { return ownLanguages; }
    public void setOwnLanguages(Set<Language> ownLanguages) { this.ownLanguages = ownLanguages; }
    public Set<HikeType> getOwnHikeTypes() { return ownHikeTypes; }
    public void setOwnHikeTypes(Set<HikeType> ownHikeTypes) { this.ownHikeTypes = ownHikeTypes; }
}
