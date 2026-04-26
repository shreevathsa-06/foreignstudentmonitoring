package com.example.api.Repository;

import com.example.api.Entity.CollegeMaster;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface CollegeRepo extends JpaRepository<CollegeMaster,Integer> {

    @Query(value = "SELECT * FROM college_master WHERE areaid IN (SELECT area_id FROM police_staff WHERE psid=:psid)",nativeQuery = true)
    List<CollegeMaster> getCollegePS(@Param("psid") Integer psid);
}
