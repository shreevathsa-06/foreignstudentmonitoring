package com.example.api.Repository;

import com.example.api.Entity.CriminalCrime;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CriminalCrimeRepo extends JpaRepository<CriminalCrime,Integer> {
}
