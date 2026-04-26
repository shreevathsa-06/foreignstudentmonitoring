package com.example.api.Controller;

import com.example.api.Entity.CityMaster;
import com.example.api.Entity.ForeignStudentCollege;
import com.example.api.Repository.CollegeRepo;
import com.example.api.Repository.ForeignPassportRepo;
import com.example.api.Repository.ForeignStudentCollegeRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;

@RestController
@CrossOrigin("*")
public class ForeignStudentCollegeController {

    @Autowired
    private ForeignStudentCollegeRepo foreignstudentcollegerepo;

    @Autowired
    private ForeignPassportRepo foreignpassportrepo;

    @Autowired
    private CollegeRepo collegerepo;

    @PostMapping("/AddForeignStudentCollege/{id}/{cid}")
    public ResponseEntity<?> AddForeignStudentCollege(@PathVariable String id,@PathVariable Integer cid, @RequestBody ForeignStudentCollege obj) {

        var fpp = foreignpassportrepo.findById(id).orElseThrow(() -> new RuntimeException("PassportNo id Not Found"));
        obj.setForeignpassport(fpp);
        var collegelst = collegerepo.findById(cid).orElseThrow(() -> new RuntimeException("College id Not Found"));
        obj.setCollegemaster(collegelst);
        DateFormat dateFormat = new SimpleDateFormat("yyyy/MM/dd");
        Date date = new Date();
        obj.setReqdate(dateFormat.format(date));

        foreignstudentcollegerepo.save(obj);
        return new ResponseEntity<>("Foreign Student Course Added Successfully", HttpStatus.OK);

    }
    @GetMapping("/GetForeignStudentCollege")
    public ResponseEntity<?> GetForeignStudentCollege() {
        var fscollege = foreignstudentcollegerepo.findAll();
        return new ResponseEntity<>(fscollege, HttpStatus.OK);
    }
}
