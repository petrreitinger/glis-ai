package com.glis.service.kling;

import com.glis.config.KlingConfig;
import com.glis.model.kling.KlingImageToVideoRequest;
import com.glis.model.kling.KlingTaskResponse;
import com.glis.model.kling.KlingTaskStatusResponse;
import com.glis.model.kling.KlingTextToVideoRequest;
import com.glis.util.CreditGuard;
import com.glis.util.KlingAuthUtil;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.Map;

// HTTP klient pro komunikaci s Kling AI API // HTTP client for communicating with Kling AI API
@Service
public class KlingClient {

    private final RestClient restClient;
    private final KlingConfig klingConfig;
    private final CreditGuard creditGuard;
    private final KlingAuthUtil klingAuthUtil;

    public KlingClient(RestClient.Builder builder, KlingConfig klingConfig, CreditGuard creditGuard,
            KlingAuthUtil klingAuthUtil) {
        this.klingConfig = klingConfig;
        this.creditGuard = creditGuard;
        this.klingAuthUtil = klingAuthUtil;
        this.restClient = builder.baseUrl(klingConfig.getBaseUrl()).build();
    }

    public String generateTextToVideo(String prompt, String style, String duration, String model, String mode,
            Boolean enableAudio) {
        creditGuard.checkCredits("default-user", 10);
        String finalPrompt = (style != null && !style.isEmpty()) ? prompt + ", " + style : prompt;
        String apiDuration = duration.replace("s", "");
        String finalModel = (model == null || model.isEmpty()) ? "kling-v1" : model;
        String finalMode = (mode == null || mode.isEmpty()) ? "std" : mode;

        KlingTextToVideoRequest request = new KlingTextToVideoRequest(
                finalModel, finalPrompt, Integer.parseInt(apiDuration),
                "16:9", finalMode, null, enableAudio != null ? enableAudio : false);

        return post("/videos/text2video", request);
    }

    public String generateImageToVideo(String prompt, String referenceImage, String duration) {
        creditGuard.checkCredits("default-user", 10);
        KlingImageToVideoRequest request = new KlingImageToVideoRequest(
                "kling-v2.6-pro", prompt, referenceImage, duration, 0.5);
        return post("/videos/image2video", request);
    }

    public String extendVideo(String originalTaskId, String prompt, String duration) {
        creditGuard.checkCredits("default-user", 5);
        Map<String, String> request = Map.of(
                "task_id", originalTaskId, "prompt", prompt, "duration", duration);
        return post("/videos/extensions", request);
    }

    public KlingTaskStatusResponse getTaskStatus(String taskId, String type) {
        String token = klingAuthUtil.generateToken(klingConfig.getAccessKey(), klingConfig.getSecretKey());
        // Výběr endpointu podle typu úlohy // Select endpoint based on task type
        String endpoint = "STORY".equalsIgnoreCase(type)
                ? "/videos/text2video/" + taskId
                : "/videos/image2video/" + taskId;

        return restClient.get()
                .uri(endpoint)
                .header("Authorization", "Bearer " + token)
                .retrieve()
                .body(KlingTaskStatusResponse.class);
    }

    private String post(String uri, Object body) {
        String token = klingAuthUtil.generateToken(klingConfig.getAccessKey(), klingConfig.getSecretKey());

        String responseBody = restClient.post()
                .uri(uri)
                .header("Authorization", "Bearer " + token)
                .contentType(MediaType.APPLICATION_JSON)
                .body(body)
                .retrieve()
                .body(String.class);

        KlingTaskResponse response = null;
        try {
            response = new com.fasterxml.jackson.databind.ObjectMapper()
                    .readValue(responseBody, KlingTaskResponse.class);
        } catch (Exception e) {
            // Chyba parsování odpovědi – zalogovat a pokračit k chybové zprávě // Response parsing error – log and fall through to error message
            throw new RuntimeException("Failed to parse Kling API response: " + responseBody, e);
        }

        if (response == null || response.taskId() == null) {
            throw new RuntimeException(
                    "Failed to initiate Kling task: " + (response != null ? response.message() : "Unknown error"));
        }

        creditGuard.deductCredits("default-user", 10);
        return response.taskId();
    }
}
