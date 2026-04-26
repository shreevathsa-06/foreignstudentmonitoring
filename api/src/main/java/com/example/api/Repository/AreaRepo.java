package com.example.api.Repository;

import com.example.api.Entity.AreaMaster;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AreaRepo extends JpaRepository<AreaMaster,Integer> {

    boolean existsByAreaname(String areaname);
}
