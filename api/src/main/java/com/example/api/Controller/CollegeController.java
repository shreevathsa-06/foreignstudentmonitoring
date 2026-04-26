package com.example.api.Controller;

import com.example.api.DTO.Emaildata;
import com.example.api.Entity.CollegeMaster;
import com.example.api.Repository.AreaRepo;
import com.example.api.Repository.CollegeRepo;
import com.example.api.SmtpService.Smtpservice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Random;

@RestController
@CrossOrigin("*")
public class CollegeController {

    @Autowired
    private CollegeRepo collegerepo;

    @Autowired
    private AreaRepo arearepo;
    @Autowired
    private Smtpservice smptservice;

    @PostMapping("/AddCollege/{id}")

    public ResponseEntity<?> AddCollege(@PathVariable Integer id, @RequestBody CollegeMaster obj) {

        Random rnd = new Random();
        int CollegeId = rnd.nextInt(100000, 999999);
        String password = String.valueOf(rnd.nextInt(1000, 9999));
        obj.setCollegeid(CollegeId);
        obj.setPassword(password);
        var areaid=arearepo.findById(id).orElseThrow(()->new RuntimeException("Area id Not Found"));
        obj.setAreamasterlst(areaid);
        collegerepo.save(obj);

        Emaildata emaildata=new Emaildata();
        emaildata.setRecipient(obj.getEmailid());
        emaildata.setSubject("Login credentials");
        String Message = "Login Credentials College Id:" + CollegeId + " & Password:" + password;
        emaildata.setMessage(Message);
        smptservice.sendMail(emaildata);


        return new ResponseEntity<>("College Register Successfully", HttpStatus.OK);

    }
    @GetMapping("/GetCollege")
    public ResponseEntity<?> GetCollege() {
        var collegelst = collegerepo.findAll();
        return new ResponseEntity<>(collegelst, HttpStatus.OK);
    }

    @PutMapping("/UpdateCollege/{id}")
    public  ResponseEntity<?> UpdateCollege(@PathVariable Integer id)
    {
        var college=collegerepo.findById(id).orElseThrow(()->new RuntimeException("College Id Not Found"));
        college.setStatus("Approve");
        collegerepo.save(college);
        return  new ResponseEntity<>("College Approve Successfully",HttpStatus.OK);
    }

    @GetMapping("/GetCollegePS/{id}")
    public ResponseEntity<?> GetCollegePS(@PathVariable Integer id) {
        var collegelst = collegerepo.getCollegePS(id);
        return new ResponseEntity<>(collegelst, HttpStatus.OK);
    }
}
