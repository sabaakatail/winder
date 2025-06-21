package com.matchme.services;

import com.matchme.entities.Profile;
import com.matchme.enums.*;
import com.matchme.exceptions.ProfileNotCompleteException;
import com.matchme.exceptions.ResourceNotFoundException;
import com.matchme.repositories.ProfileRepository;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class RecommendationService {
    private final ProfileRepository profileRepository;

    public RecommendationService(ProfileRepository profileRepository) {
        this.profileRepository = profileRepository;
    }

    public List<Long> getRecommendations(Long userId) {
        // 1. Check if user's profile is complete
        Profile user = profileRepository.findById(userId).
                orElseThrow(() -> new ResourceNotFoundException("User profile not found with id: " + userId));
        if (!user.isProfileCompleted()) {
            throw new ProfileNotCompleteException("Profile must be complete to see recommendations");
        }
        // 2. Get a candidate pool (location filter, exclude self/connections/dismissals)
        // 3. Loop through candidates with calculateScore
        // 4. sort the strong matches and return
        return List.of();
    }

    private static final int SINGLE_CHOICE_SCORE = 20;
    private static final int MULTI_CHOICE_SCORE = 10;
    // Helper function to implement scoring logic
    private int calculateScore(Profile user, Profile candidate) {
        int score = 0;
        // Score based on Experience, Pace, Hike Types, and Languages
        if (user.getPreferredExperienceLevel() == null) {
            score += SINGLE_CHOICE_SCORE / 2; // +10 for no preference
        } else if (user.getPreferredExperienceLevel() == candidate.getOwnExperienceLevel()){
            score += SINGLE_CHOICE_SCORE; // +20 for exact match
        }
        if (user.getPreferredPace() == null) {
            score += SINGLE_CHOICE_SCORE / 2;
        } else if (user.getPreferredPace() == candidate.getOwnPace()) {
            score += SINGLE_CHOICE_SCORE;
        }

        if (user.getPreferredHikeTypes() == null || user.getPreferredHikeTypes().isEmpty()) {
            score += MULTI_CHOICE_SCORE / 2;
        } else {
            Set<HikeType> commonHikeTypes = new HashSet<>(user.getPreferredHikeTypes());
            commonHikeTypes.retainAll(candidate.getOwnHikeTypes());
            score += commonHikeTypes.size() * MULTI_CHOICE_SCORE;
        }

        if (user.getPreferredLanguages() == null || user.getPreferredLanguages().isEmpty()) {
            score += MULTI_CHOICE_SCORE / 2;
        } else {
            Set<Language> commonLanguages = new HashSet<>(user.getPreferredLanguages());
            commonLanguages.retainAll(candidate.getOwnLanguages());
            score += commonLanguages.size() * MULTI_CHOICE_SCORE;
        }
        return score;
    }
}
