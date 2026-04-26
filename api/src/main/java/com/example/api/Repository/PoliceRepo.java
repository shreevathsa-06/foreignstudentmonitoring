package com.example.api.Repository;

import com.example.api.Entity.PoliceStaff;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PoliceRepo extends JpaRepository<PoliceStaff,Integer> {
}
