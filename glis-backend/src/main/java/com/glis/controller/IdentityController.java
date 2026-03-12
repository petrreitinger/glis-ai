package com.glis.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Map;
import java.util.UUID;

// Synchronizace identity uživatele nahráním fotek obličeje // Sync user identity by uploading face photos
@RestController
@RequestMapping("/api/identity")
@CrossOrigin(origins = "*")
public class IdentityController {

    private static final String UPLOAD_DIR = "uploads/";

    @PostMapping("/sync")
    public ResponseEntity<Map<String, String>> syncIdentity(
            @RequestParam("front") MultipartFile front,
            @RequestParam("profile") MultipartFile profile,
            @RequestParam("angle") MultipartFile angle) {

        try {
            // Vytvoření adresáře pro každého uživatele podle UUID // Create a per-user directory keyed by UUID
            String userId = UUID.randomUUID().toString();
            Path userDir = Paths.get(UPLOAD_DIR + userId);
            if (!Files.exists(userDir)) {
                Files.createDirectories(userDir);
            }

            saveFile(front, userDir, "front");
            saveFile(profile, userDir, "profile");
            saveFile(angle, userDir, "angle");

            // Identita uzamčena, vrací ID postavy // Identity locked, returns character ID
            return ResponseEntity.ok(Map.of("status", "LOCKED", "characterId", userId));

        } catch (IOException e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Failed to upload"));
        }
    }

    // Uložení souboru z HTTP požadavku na disk // Save file from HTTP request to disk
    private void saveFile(MultipartFile file, Path dir, String namePrefix) throws IOException {
        if (file.isEmpty()) return;
        String originalFilename = file.getOriginalFilename();
        String extension = (originalFilename != null && originalFilename.contains("."))
                ? originalFilename.substring(originalFilename.lastIndexOf("."))
                : "";
        file.transferTo(dir.resolve(namePrefix + extension));
    }
}
