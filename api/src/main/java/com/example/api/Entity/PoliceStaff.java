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

public class PoliceStaff {

    @Id
    private int psid;
    private String psname;
    private String password;
    private String mobileno;
    private String emailid;
    private String address;

    @ManyToOne
    @JoinColumn(name = "area_id")
    private AreaMaster areamaster;

    @OneToMany(mappedBy = "policestaff")
    @JsonIgnore
    private List<CrimeMaster> crimemaster;
}
