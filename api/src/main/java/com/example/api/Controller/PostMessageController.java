package com.example.api.Controller;

import com.example.api.Entity.CriminalCrime;
import com.example.api.Entity.PostMessage;
import com.example.api.Repository.CrimeRepo;
import com.example.api.Repository.ForeignPassportRepo;
import com.example.api.Repository.PostMessageRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;

@RestController
@CrossOrigin("*")
public class PostMessageController {

    @Autowired
    private PostMessageRepo postmessagerepo;

    @Autowired
    private ForeignPassportRepo foreignpassportrepo;

    @Autowired
    private CrimeRepo crimerepo;

    @PostMapping("/AddPostMessage/{id}/{cid}")
    public ResponseEntity<?> AddPostMessage(@PathVariable String id, @PathVariable Integer cid, @RequestBody PostMessage obj) {

        var fpp = foreignpassportrepo.findById(id).orElseThrow(() -> new RuntimeException("PassportNo id Not Found"));
        obj.setForeignpassport_lst(fpp);
        var crimelst = crimerepo.findById(cid).orElseThrow(() -> new RuntimeException("Crime id Not Found"));
        obj.setCrimemasterlst(crimelst);
        DateFormat dateFormat = new SimpleDateFormat("yyyy/MM/dd");
        Date date = new Date();
        obj.setPdate(dateFormat.format(date));
        postmessagerepo.save(obj);
        return new ResponseEntity<>("Message Post Successfully", HttpStatus.OK);

    }

    @GetMapping("/GetPostMessage")
    public ResponseEntity<?> GetPostMessage() {
        var postmsginfo = postmessagerepo.findAll();
        return new ResponseEntity<>(postmsginfo, HttpStatus.OK);
    }

}
