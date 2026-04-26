package com.example.api.Controller;

import com.example.api.Entity.AreaMaster;
import com.example.api.Repository.AreaRepo;
import com.example.api.Repository.CityRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class AreaController {

    @Autowired
    private AreaRepo areaRepo;

    @Autowired
    private CityRepo cityrepo;

    @PostMapping("/AddArea/{id}")
    public ResponseEntity<?> AddArea(@PathVariable Integer id, @RequestBody AreaMaster obj) {
        if(areaRepo.existsByAreaname(obj.getAreaname())) {
            return new ResponseEntity<>("Area Added Already", HttpStatus.ALREADY_REPORTED);
        }
        else {
            var cityid=cityrepo.findById(id).orElseThrow(()->new RuntimeException("City id Not Found"));
            obj.setCitymasterlst(cityid);
            areaRepo.save(obj);
            return new ResponseEntity<>("Area Added Successfully", HttpStatus.OK);
        }
    }
    @GetMapping("/GetArea")
    public ResponseEntity<?> GetArea() {
        var areainfo = areaRepo.findAll();
        return new ResponseEntity<>(areainfo, HttpStatus.OK);
    }
}
