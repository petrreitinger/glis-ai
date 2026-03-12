package com.glis.model.kling;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;

// Požadavek na generování videa z textu // Request to generate video from text prompt
@JsonInclude(JsonInclude.Include.NON_NULL)
public record KlingTextToVideoRequest(
        @JsonProperty("model_name") String model,
        @JsonProperty("prompt") String prompt,
        @JsonProperty("duration") Integer duration,
        @JsonProperty("aspect_ratio") String aspectRatio,
        @JsonProperty("mode") String mode,
        @JsonProperty("audio_source") String audioSource,
        @JsonProperty("enable_audio") Boolean enableAudio) {
}
