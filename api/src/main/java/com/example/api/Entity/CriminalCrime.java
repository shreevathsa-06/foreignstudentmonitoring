package com.example.api.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class CriminalCrime {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public int ccid;
    public String crimedetails;

    @ManyToOne
    @JoinColumn(name="crimeid")
    private CrimeMaster crimemaster;

    @ManyToOne
    @JoinColumn(name="passportno")
    private ForeignPassport foreignpassportlst;

}
