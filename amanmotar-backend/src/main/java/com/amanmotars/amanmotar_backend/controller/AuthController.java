package com.amanmotars.amanmotar_backend.controller;



import com.amanmotars.amanmotar_backend.model.User;
import com.amanmotars.amanmotar_backend.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        return ResponseEntity.ok(authService.register(user));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginReq) {
        return ResponseEntity.ok(authService.login(loginReq.getUsername(), loginReq.getPassword()));
    }
}

