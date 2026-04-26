package com.example.api.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Entity
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class ForeignPassport {

    @Id
    public String passportno;
    public String name;
    public String gname;
    public String gender;
    public String dob;
    public String mobileno;
    public String emailid;
    public String gmobileno;
    public String caddress;
    public String saddress;
    public String visafromdate;
    public String visatodate;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String filepath;

    @OneToMany(mappedBy = "foreignpassport")
    @JsonIgnore
    private List<ForeignStudentCollege> foreignstudentcollege;

    @OneToMany(mappedBy = "foreignpassportlst")
    @JsonIgnore
    private List<CriminalCrime> criminalcrimelst;
}
