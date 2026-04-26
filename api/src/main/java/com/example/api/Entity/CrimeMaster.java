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
public class CrimeMaster {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public int crimeid;
    public String crimename;
    public String crimedate;
    public String crimedescription;

    @ManyToOne
    @JoinColumn(name="psid")
    private PoliceStaff policestaff;

    @OneToMany(mappedBy = "crimemaster")
    @JsonIgnore
    private List<CriminalCrime> criminalcrime;


}
