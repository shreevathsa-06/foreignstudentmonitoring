package com.example.api.Repository;

import com.example.api.Entity.ForeignStudentCollege;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ForeignStudentCollegeRepo extends JpaRepository<ForeignStudentCollege,Integer> {
}
