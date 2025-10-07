package com.amanmotars.amanmotar_backend.controller;


import com.amanmotars.amanmotar_backend.model.CarDetail;
import com.amanmotars.amanmotar_backend.model.User;
import com.amanmotars.amanmotar_backend.repo.CarDetailRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/cars")
public class CarController {

    @Autowired private CarDetailRepository carRepo;

    @GetMapping("/aman")
    public List<CarDetail> getAll() {
        return carRepo.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<CarDetail> getById(@PathVariable Integer id) {
        return carRepo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public CarDetail create(@RequestBody CarDetail car) {
        return carRepo.save(car);
    }

    @PutMapping("/{id}")
    public ResponseEntity<CarDetail> update(@PathVariable Integer id, @RequestBody CarDetail input) {
        return carRepo.findById(id).map(c -> {
            c.setName(input.getName());
            c.setPrice(input.getPrice());
            c.setUrl(input.getUrl());
            carRepo.save(c);
            return ResponseEntity.ok(c);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        if (!carRepo.existsById(id)) return ResponseEntity.notFound().build();
        carRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
