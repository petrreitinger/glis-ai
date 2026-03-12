package com.glis;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// Vstupní bod Spring Boot aplikace // Spring Boot application entry point
@SpringBootApplication
public class GlisApplication {

	public static void main(String[] args) {
		// Spustí aplikaci // Starts the application
		SpringApplication.run(GlisApplication.class, args);
	}

}
