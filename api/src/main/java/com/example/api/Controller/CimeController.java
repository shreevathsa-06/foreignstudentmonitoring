package com.example.api.Controller;

import com.example.api.Entity.CrimeMaster;
import com.example.api.Repository.CrimeRepo;
import com.example.api.Repository.PoliceRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;

@RestController
@CrossOrigin("*")
public class CimeController {

    @Autowired
    private CrimeRepo crimerepo;

    @Autowired
    private PoliceRepo policerepo;

    @PostMapping("/AddCrime/{id}")
    public ResponseEntity<?> AddCrime(@PathVariable Integer id, @RequestBody CrimeMaster obj) {

        var policelst = policerepo.findById(id).orElseThrow(() -> new RuntimeException("Police id Not Found"));
        obj.setPolicestaff(policelst);
        DateFormat dateFormat = new SimpleDateFormat("yyyy/MM/dd");
        Date date = new Date();
        obj.setCrimedate(dateFormat.format(date));
        crimerepo.save(obj);
        return new ResponseEntity<>("Crime Details Added Successfully", HttpStatus.OK);

    }
    @GetMapping("/GetCrime")
    public ResponseEntity<?> GetCrime() {
        var crimeinfo = crimerepo.findAll();
        return new ResponseEntity<>(crimeinfo, HttpStatus.OK);
    }
}
