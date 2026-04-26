package com.example.api.Controller;

import com.example.api.DTO.Emaildata;
import com.example.api.Entity.PassportStaff;
import com.example.api.Repository.CityRepo;
import com.example.api.Repository.PassportStaffRepo;
import com.example.api.SmtpService.Smtpservice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Random;

@RestController
@CrossOrigin("*")
public class PassportController {

    @Autowired
    private PassportStaffRepo passportrepo;

    @Autowired
    private CityRepo cityRepo;

    @Autowired
    private Smtpservice smptservice;

    @PostMapping("/AddPassportStaff/{id}")

    public ResponseEntity<?> AddPassportStaff(@PathVariable Integer id, @RequestBody PassportStaff obj) {

        Random rnd = new Random();
        int PassportStaffId = rnd.nextInt(100000, 999999);
        String password = String.valueOf(rnd.nextInt(1000, 9999));
        obj.setPpsid(PassportStaffId);
        obj.setPassword(password);
        var cityid = cityRepo.findById(id).orElseThrow(() -> new RuntimeException("City id Not Found"));
        obj.setCitymaster(cityid);
        passportrepo.save(obj);

        Emaildata emaildata = new Emaildata();
        emaildata.setRecipient(obj.getEmailid());
        emaildata.setSubject("Login credentials");
        String Message = "Login Credentials PassportStaff Id:" + PassportStaffId + " & Password:" + password;
        emaildata.setMessage(Message);

        smptservice.sendMail(emaildata);

        return new ResponseEntity<>("Passport Staff Added Successfully", HttpStatus.OK);
//        }


    }

    @GetMapping("/GetPassportStaff")
    public ResponseEntity<?> GetPassportStaff() {
        var ppslst = passportrepo.findAll();
        return new ResponseEntity<>(ppslst, HttpStatus.OK);
    }
}
