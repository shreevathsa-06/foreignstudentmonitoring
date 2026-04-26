package com.example.api.Controller;

import com.example.api.Entity.CriminalCrime;
import com.example.api.Entity.ForeignPassport;
import com.example.api.Entity.ForeignStudentCollege;
import com.example.api.Repository.CrimeRepo;
import com.example.api.Repository.CriminalCrimeRepo;
import com.example.api.Repository.ForeignPassportRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;

@RestController
@CrossOrigin("*")
public class CriminalCrimeController {

    @Autowired
    private CriminalCrimeRepo criminalcrimerepo;

    @Autowired
    private ForeignPassportRepo foreignpassportrepo;

    @Autowired
    private CrimeRepo crimerepo;

    @PostMapping("/AddCriminalCrime/{id}/{cid}")
    public ResponseEntity<?> AddCriminalCrime(@PathVariable String id, @PathVariable Integer cid, @RequestBody CriminalCrime obj) {

        var fpp = foreignpassportrepo.findById(id).orElseThrow(() -> new RuntimeException("PassportNo id Not Found"));
        obj.setForeignpassportlst(fpp);
        var crimelst = crimerepo.findById(cid).orElseThrow(() -> new RuntimeException("Crime id Not Found"));
        obj.setCrimemaster(crimelst);

        criminalcrimerepo.save(obj);
        return new ResponseEntity<>("Criminal Crime Added Successfully", HttpStatus.OK);

    }

    @GetMapping("/GetCriminalCrime")
    public ResponseEntity<?> GetCriminalCrime() {
        var criminalcrimeinfo = criminalcrimerepo.findAll();
        return new ResponseEntity<>(criminalcrimeinfo, HttpStatus.OK);
    }
}
