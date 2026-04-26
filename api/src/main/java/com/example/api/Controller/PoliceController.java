package com.example.api.Controller;

import com.example.api.DTO.Emaildata;
import com.example.api.Entity.PoliceStaff;
import com.example.api.Repository.AreaRepo;
import com.example.api.Repository.PoliceRepo;
import com.example.api.SmtpService.Smtpservice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Random;

@RestController
@CrossOrigin("*")
public class PoliceController {
    @Autowired
    private AreaRepo arearepo;

    @Autowired
    private PoliceRepo policerepo;

    @Autowired
    private Smtpservice smptservice;

    @PostMapping("/AddPoliceStation/{id}")

    public ResponseEntity<?> AddPoliceStation(@PathVariable Integer id, @RequestBody PoliceStaff obj) {


        Random rnd = new Random();
        int PSId = rnd.nextInt(100000, 999999);
        String password = String.valueOf(rnd.nextInt(1000, 9999));
        obj.setPsid(PSId);
        obj.setPassword(password);
        var areaid=arearepo.findById(id).orElseThrow(()->new RuntimeException("Area id Not Found"));
        obj.setAreamaster(areaid);
        policerepo.save(obj);

        Emaildata emaildata=new Emaildata();
        emaildata.setRecipient(obj.getEmailid());
        emaildata.setSubject("Login credentials");
        String Message = "Login Credentials Police Id:" + PSId + " & Password:" + password;
        emaildata.setMessage(Message);
        smptservice.sendMail(emaildata);

        return new ResponseEntity<>("Police Station Added Successfully", HttpStatus.OK);

    }
    @GetMapping("/GetPoliceStation")
    public ResponseEntity<?> GetPoliceStation() {
        var policestationlst = policerepo.findAll();
        return new ResponseEntity<>(policestationlst, HttpStatus.OK);
    }
}
