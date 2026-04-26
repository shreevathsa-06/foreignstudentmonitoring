package com.example.api.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class PassportStaff {

    @Id
    private int ppsid;
    private String ppstaffname;
    private String password;
    private String mobileno;
    private String emailid;
    private String address;

    @ManyToOne
    @JoinColumn(name="city_id")
    private CityMaster citymaster;
}
