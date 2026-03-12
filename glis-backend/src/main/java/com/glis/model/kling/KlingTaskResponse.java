package com.glis.model.kling;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

// Odpověď Kling API po vytvoření úlohy // Kling API response after task creation
@JsonIgnoreProperties(ignoreUnknown = true)
public record KlingTaskResponse(
        @JsonProperty("code") int code,
        @JsonProperty("message") String message,
        @JsonProperty("data") Data data) {

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record Data(@JsonProperty("task_id") String taskId) {
    }

    public String taskId() {
        return data != null ? data.taskId : null;
    }
}
