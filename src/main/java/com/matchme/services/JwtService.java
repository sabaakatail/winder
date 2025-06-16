package com.matchme.services;

import com.matchme.entities.Profile;
import org.springframework.stereotype.Service;

/* A service for handling JSON Web Tokens (JWTs)
   For now, this is a stub that generates a dummy token */
@Service
public class JwtService {
    // TODO: This is a STUB implementation. Will be replaced later with real JWT generation logic
    public String generateToken(Profile profile) {
        return "dummy-jwt-token-for-" + profile.getEmail();
    }
}
