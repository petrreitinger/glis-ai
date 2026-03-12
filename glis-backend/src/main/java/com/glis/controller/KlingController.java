package com.glis.controller;

import com.glis.service.kling.VideoStitcherService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

// Spouštění a sledování úloh generování videa přes Kling AI // Trigger and monitor Kling AI video generation tasks
@RestController
@RequestMapping("/api/kling")
@CrossOrigin(origins = "*")
public class KlingController {

    private final VideoStitcherService videoService;

    public KlingController(VideoStitcherService videoService) {
        this.videoService = videoService;
    }

    @PostMapping("/story")
    public ResponseEntity<?> createStoryVideo(@RequestBody Map<String, Object> payload) {
        String prompt = (String) payload.get("prompt");
        String style = (String) payload.get("style");
        String model = (String) payload.get("model");
        String mode = (String) payload.get("mode");
        Boolean enableAudio = payload.get("enableAudio") != null ? (Boolean) payload.get("enableAudio") : false;
        // Výchozí délka 10s pokud není zadána // Default duration 10s if not specified
        int duration = payload.containsKey("duration") ? Integer.parseInt(payload.get("duration").toString()) : 10;

        if (prompt == null || prompt.isBlank()) {
            return ResponseEntity.badRequest().body("Prompt is required");
        }

        try {
            String taskId = videoService.startStoryTask(prompt, style, duration, model, mode, enableAudio);
            return ResponseEntity.accepted().body(Map.of("message", "Story task started", "taskId", taskId));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/diary")
    public ResponseEntity<?> createDiaryVideo(@RequestBody Map<String, String> payload) {
        String prompt = payload.get("prompt");
        String imageUrl = payload.get("imageUrl");

        if (prompt == null || imageUrl == null) {
            return ResponseEntity.badRequest().body("Prompt and imageUrl are required");
        }

        try {
            String taskId = videoService.startDiaryTask(prompt, imageUrl);
            return ResponseEntity.accepted().body(Map.of("message", "Diary task started", "taskId", taskId));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/tasks")
    public ResponseEntity<?> listTasks() {
        return ResponseEntity.ok(videoService.getUserTasks());
    }
}
