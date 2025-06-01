package com.matchme.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.matchme.entities.Profile;

@Repository
public interface ProfileRepository extends JpaRepository<Profile, Long>{




}

