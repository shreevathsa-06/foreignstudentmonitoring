package com.example.api.Repository;

import com.example.api.Entity.CrimeMaster;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CrimeRepo extends JpaRepository<CrimeMaster,Integer> {
}
