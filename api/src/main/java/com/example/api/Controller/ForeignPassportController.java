package com.example.api.Controller;

import com.example.api.Entity.ForeignPassport;
import com.example.api.Repository.ForeignPassportRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class ForeignPassportController {
    @Autowired
    private ForeignPassportRepo foreignpassportrepo;

    @PostMapping("/AddForeignPassport")
    public ResponseEntity<?> AddForeignPassport(@RequestBody ForeignPassport obj) {

            foreignpassportrepo.save(obj);
            return new ResponseEntity<>("Foreign Student Passport Added Successfully", HttpStatus.OK);

    }

    @GetMapping("/GetForeignPassport/{passportno}")
    public ResponseEntity<?> GetForeignPassport(@PathVariable String passportno) {

        var foreignpplst = foreignpassportrepo.findByPassportno(passportno);
        return new ResponseEntity<>(foreignpplst, HttpStatus.OK);
    }
}
