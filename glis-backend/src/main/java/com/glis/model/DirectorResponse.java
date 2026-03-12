package com.glis.model;

import com.fasterxml.jackson.annotation.JsonProperty;

// Odpověď AI režiséra obsahující vizuální a negativní prompt // AI director response containing visual and negative prompt
public record DirectorResponse(
        @JsonProperty("visual_prompt") String visualPrompt,
        @JsonProperty("negative_prompt") String negativePrompt) {
}
