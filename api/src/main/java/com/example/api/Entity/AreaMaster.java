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
public class AreaMaster {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private  int areaid;
    private String areaname;

    @ManyToOne
    @JoinColumn(name="cityid")
    private CityMaster citymasterlst;

    @OneToMany(mappedBy = "areamasterlst")
    @JsonIgnore
    private List<CollegeMaster> collegemaster;
}
