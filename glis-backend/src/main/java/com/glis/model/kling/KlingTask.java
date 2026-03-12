package com.glis.model.kling;

import java.time.LocalDateTime;

// Interní reprezentace úlohy generování videa // Internal representation of a video generation task
public class KlingTask {
    private String id;
    private String klingTaskId;
    private String status; // PENDING, PROCESSING, SUCCEEDED, FAILED
    private String type;   // STORY, DIARY
    private String prompt;
    private int currentDuration;
    private int targetDuration;
    private int extensionCount;
    private String videoUrl;
    private String userId;
    private LocalDateTime createdAt;

    public KlingTask(String id, String klingTaskId, String type, String prompt, int targetDuration, String userId) {
        this.id = id;
        this.klingTaskId = klingTaskId;
        this.type = type;
        this.prompt = prompt;
        this.targetDuration = targetDuration;
        this.userId = userId;
        this.status = "PENDING";
        this.currentDuration = 10; // Počáteční délka prvního klipu // Initial duration of the first clip
        this.createdAt = LocalDateTime.now();
        this.extensionCount = 0;
    }

    public String getId() { return id; }
    public String getType() { return type; }
    public String getKlingTaskId() { return klingTaskId; }
    public void setKlingTaskId(String klingTaskId) { this.klingTaskId = klingTaskId; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public int getTargetDuration() { return targetDuration; }
    public int getCurrentDuration() { return currentDuration; }
    public void setCurrentDuration(int currentDuration) { this.currentDuration = currentDuration; }
    public int getExtensionCount() { return extensionCount; }
    public void incrementExtensionCount() { this.extensionCount++; }
    public String getPrompt() { return prompt; }
    public String getVideoUrl() { return videoUrl; }
    public void setVideoUrl(String videoUrl) { this.videoUrl = videoUrl; }
}
