package com.example.api.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class ForeignStudentCollege {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public int fscid;
    public String coursename;
    public String reqdate;

    @ManyToOne
    @JoinColumn(name="passportno")
    public ForeignPassport foreignpassport;

    @ManyToOne
    @JoinColumn(name="collegeid")
    public CollegeMaster collegemaster;

}
