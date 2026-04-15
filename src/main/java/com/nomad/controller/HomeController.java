package com.nomad.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "index";
    }

    @GetMapping("/laptops")
    public String laptops() {
        return "laptops";
    }

    @GetMapping("/product/{id}")
    public String product() {
        return "product";
    }

    @GetMapping("/panel")
    public String panel() {
        return "panel";
    }

    @GetMapping("/checkout")
    public String checkout() {
        return "checkout";
    }
}
