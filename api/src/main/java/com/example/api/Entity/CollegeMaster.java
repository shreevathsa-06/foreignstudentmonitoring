package com.example.api.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class CollegeMaster {

    @Id
    private int collegeid;
    private String collegename;
    private String password;
    private String mobileno;
    private String emailid;
    private String address;
    private String status;

    @ManyToOne
    @JoinColumn(name = "areaid")
    private AreaMaster areamasterlst;

    @OneToMany(mappedBy = "collegemaster")
    @JsonIgnore
    private List<ForeignStudentCollege> foreignstudentcollegelst;
}
