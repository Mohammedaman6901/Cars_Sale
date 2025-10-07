package com.amanmotars.amanmotar_backend.repo;

import com.amanmotars.amanmotar_backend.model.CarDetail;
import com.amanmotars.amanmotar_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CarDetailRepository extends JpaRepository<CarDetail, Integer> { }