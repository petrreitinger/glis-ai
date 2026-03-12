package com.glis.controller;

import com.glis.model.VoiceResponse;
import com.glis.service.VoiceProcessingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping("/api/voice")
@CrossOrigin(origins = "http://localhost:5173") // Otevírá API pro React klienta // Opens API for React client
public class VoiceController {

    private final VoiceProcessingService voiceProcessingService;

    public VoiceController(VoiceProcessingService voiceProcessingService) {
        this.voiceProcessingService = voiceProcessingService;
    }

    @PostMapping("/process")
    public ResponseEntity<VoiceResponse> processVoice(@RequestParam("file") MultipartFile file) {
        try {
            // Předání audia ke zpracování AI a vrácení přepisu + vizuálního promptu // Pass audio to AI processing and return transcript + visual prompt
            VoiceResponse response = voiceProcessingService.processVoice(file);
            return ResponseEntity.ok(response);
        } catch (IOException e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
