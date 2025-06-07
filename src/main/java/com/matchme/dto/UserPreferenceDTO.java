package com.matchme.dto;

import java.util.Set;
import com.matchme.enums.*;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

public class UserPreferenceDTO {
    @NotNull(message = "Preferred experience level must not be null")
    private ExperienceLevel preferredExperienceLevel;

    @NotNull(message = "Preferred pace must not be null")
    private Pace preferredPace;

    @NotNull(message = "Preferred region must not be null")
    private Region preferredRegion;

    @NotEmpty(message = "At least one preferred language must be selected")
    private Set<Language> preferredLanguages;

    @NotEmpty(message = "At least one preferred hike type must be selected")
    private Set<HikeType> preferredHikeTypes;

    public UserPreferenceDTO() {}

    public UserPreferenceDTO(ExperienceLevel preferredExperienceLevel, Pace preferredPace, Region preferredRegion, Set<Language> preferredLanguages, Set<HikeType> preferredHikeTypes) {
        this.preferredExperienceLevel = preferredExperienceLevel;
        this.preferredPace = preferredPace;
        this.preferredRegion = preferredRegion;
        this.preferredLanguages = preferredLanguages;
        this.preferredHikeTypes = preferredHikeTypes;
    }

    public ExperienceLevel getPreferredExperienceLevel() { return preferredExperienceLevel; }
    public void setPreferredExperienceLevel(ExperienceLevel preferredExperienceLevel) { this.preferredExperienceLevel = preferredExperienceLevel; }
    public Pace getPreferredPace() { return preferredPace; }
    public void setPreferredPace(Pace preferredPace) { this.preferredPace = preferredPace; }
    public Region getPreferredRegion() { return preferredRegion; }
    public void setPreferredRegion(Region preferredRegion) { this.preferredRegion = preferredRegion; }
    public Set<Language> getPreferredLanguages() { return preferredLanguages; }
    public void setPreferredLanguages(Set<Language> preferredLanguages) { this.preferredLanguages = preferredLanguages; }
    public Set<HikeType> getPreferredHikeTypes() { return preferredHikeTypes; }
    public void setPreferredHikeTypes(Set<HikeType> preferredHikeTypes) { this.preferredHikeTypes = preferredHikeTypes; }

    public static UserPreferenceDTO fromProfile(com.matchme.entities.Profile profile) {
        return new UserPreferenceDTO(
            profile.getPreferredExperienceLevel(),
            profile.getPreferredPace(),
            profile.getPreferredRegion(),
            profile.getPreferredLanguages(),
            profile.getPreferredHikeTypes()
        );
    }
}
