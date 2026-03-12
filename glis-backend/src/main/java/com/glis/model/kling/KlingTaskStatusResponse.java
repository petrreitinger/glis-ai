package com.glis.model.kling;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

// Odpověď o stavu úlohy včetně výsledných videí // Task status response including resulting videos
@JsonIgnoreProperties(ignoreUnknown = true)
public record KlingTaskStatusResponse(
        @JsonProperty("code") int code,
        @JsonProperty("message") String message,
        @JsonProperty("data") Data data) {

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record Data(
            @JsonProperty("task_id") String taskId,
            @JsonProperty("task_status") String taskStatus, // submitted, processing, succeed, failed
            @JsonProperty("task_result") TaskResult taskResult) {
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record TaskResult(@JsonProperty("videos") List<Video> videos) {
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record Video(
            @JsonProperty("id") String id,
            @JsonProperty("url") String url,
            @JsonProperty("duration") String duration) {
    }
}
