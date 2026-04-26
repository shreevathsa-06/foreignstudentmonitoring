package com.example.api.Repository;

import com.example.api.Entity.PassportStaff;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PassportStaffRepo extends JpaRepository<PassportStaff,Integer> {
}
