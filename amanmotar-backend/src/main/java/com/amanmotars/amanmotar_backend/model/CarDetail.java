package com.amanmotars.amanmotar_backend.model;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "cardetails")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class CarDetail {
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Integer getPrice() {
        return price;
    }

    public void setPrice(Integer price) {
        this.price = price;
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    @Id
    private Integer id; // id provided by seed
    private String name;
    private Integer price;

    @Column(length = 1000)
    private String url;
}

