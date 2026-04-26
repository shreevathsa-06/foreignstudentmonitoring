package com.example.api.Repository;

import com.example.api.Entity.ForeignPassport;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ForeignPassportRepo extends JpaRepository<ForeignPassport,String> {

    List<ForeignPassport> findByPassportno(String passportno);
}
