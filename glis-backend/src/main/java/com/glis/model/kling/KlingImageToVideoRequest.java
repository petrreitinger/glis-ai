package com.glis.model.kling;

import com.fasterxml.jackson.annotation.JsonProperty;

// Požadavek na generování videa z referenčního obrázku // Request to generate video from a reference image
public record KlingImageToVideoRequest(
        @JsonProperty("model") String model,
        @JsonProperty("prompt") String prompt,
        @JsonProperty("image") String image,
        @JsonProperty("duration") String duration,
        @JsonProperty("cfg_scale") double cfgScale) {
}
