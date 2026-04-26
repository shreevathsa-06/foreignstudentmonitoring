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
public class PostMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    public int pmid;
    public String pmsg;
    public String pdate;
    public int ppsid;

    @ManyToOne
    @JoinColumn(name="crime_id")
    private CrimeMaster crimemasterlst;

    @ManyToOne
    @JoinColumn(name="passport_no")
    private ForeignPassport foreignpassport_lst;
}
