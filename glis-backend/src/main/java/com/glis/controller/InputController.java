package com.glis.controller;

import com.glis.model.DirectorResponse;
import com.glis.service.DirectorService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.ResponseEntity;

import java.util.Map;

// Kontroler pro vstupní data – deleguje na AI režiséra // Controller for input data – delegates to AI director
@RestController
@RequestMapping("/api/v1/input")
public class InputController {

    private static final Logger log = LoggerFactory.getLogger(InputController.class);
    private final DirectorService directorService;

    public InputController(DirectorService directorService) {
        this.directorService = directorService;
    }

    @PostMapping
    public ResponseEntity<?> handleInput(
            @RequestParam(value = "text", required = false) String text,
            @RequestParam(value = "styleId", required = false) String styleId,
            @RequestParam(value = "audio", required = false) MultipartFile audio) {

        if (text != null && !text.isBlank()) {
            // Pokud chybí styleId, vrať chybu // If styleId is missing, return error
            if (styleId == null || styleId.isBlank()) {
                return ResponseEntity.badRequest().body(Map.of("error", "styleId is required"));
            }

            try {
                // AI režisér vytvoří vizuální prompt ze vstupu a stylu // AI director creates visual prompt from input and style
                DirectorResponse response = directorService.directScene(text, styleId, null);
                return ResponseEntity.ok(Map.of(
                        "visual_prompt", response.visualPrompt(),
                        "negative_prompt", response.negativePrompt() != null ? response.negativePrompt() : "",
                        "style_prompt", ""
                ));
            } catch (Exception e) {
                log.error("Chyba při generování scény // Error generating scene", e);
                return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
            }
        } else if (audio != null && !audio.isEmpty()) {
            // Vrátí metadata audio souboru // Return audio file metadata
            return ResponseEntity.ok(Map.of("type", "audio", "filename", audio.getOriginalFilename(), "size", audio.getSize()));
        } else {
            return ResponseEntity.badRequest().body(Map.of("error", "Either 'text' or 'audio' must be provided."));
        }
    }
}
