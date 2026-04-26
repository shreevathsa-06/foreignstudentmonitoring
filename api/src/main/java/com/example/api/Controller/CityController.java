package com.example.api.Controller;

import com.example.api.Entity.CityMaster;
import com.example.api.Repository.CityRepo;
import com.example.api.Repository.StateRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class CityController {

    @Autowired
    private CityRepo cityrepo;

    @Autowired
    private StateRepo staterepo;

    @PostMapping("/AddCity/{id}")
    public ResponseEntity<?> AddCity(@PathVariable Integer id, @RequestBody CityMaster obj) {
        if(cityrepo.existsByCityname(obj.getCityname())) {
            return new ResponseEntity<>("City Added Already", HttpStatus.ALREADY_REPORTED);
        }
        else {
            var statedata=staterepo.findById(id).orElseThrow(()->new RuntimeException("Course id Not Found"));
            obj.setStatemaster(statedata);
            cityrepo.save(obj);
            return new ResponseEntity<>("City Added Successfully", HttpStatus.OK);
        }
    }
    @GetMapping("/GetCity")
    public ResponseEntity<?> GetCity() {
        var cityinfo = cityrepo.findAll();
        return new ResponseEntity<>(cityinfo, HttpStatus.OK);
    }
}
