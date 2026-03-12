package com.glis.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.glis.model.DirectorResponse;
import com.glis.model.StylePreset;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.util.Optional;

// Převod uživatelského vstupu na vizuální prompt pomocí AI // Convert user input to visual prompt using AI
@Service
public class DirectorService {

    private final ChatClient chatClient;
    private final StyleManager styleManager;
    private final ObjectMapper objectMapper;

    public DirectorService(ChatClient.Builder chatClientBuilder, StyleManager styleManager, ObjectMapper objectMapper) {
        this.chatClient = chatClientBuilder.build();
        this.styleManager = styleManager;
        this.objectMapper = objectMapper;
    }

    public DirectorResponse directScene(String userInput, String styleId, String identityDescription) {
        Optional<StylePreset> styleOpt = styleManager.getStyleById(styleId);
        if (styleOpt.isEmpty()) {
            throw new IllegalArgumentException("Invalid Style ID: " + styleId);
        }
        StylePreset style = styleOpt.get();

        // Přidání popisu identity postavy pokud je zadán // Append character identity description if provided
        String identityPart = "";
        if (identityDescription != null && !identityDescription.isBlank()) {
            identityPart = "Identity: Refer to the character as 'The Subject' and include their physical description: '"
                    + identityDescription + "'.";
        }

        String systemPrompt = String.format("""
                You are an expert Prompter for Kling AI.
                Task: Convert the user's diary entry: "%s" into a visual scene description.
                Constraint: Apply the visual rules of the selected style: "%s".
                %s
                Output: JSON with visual_prompt and negative_prompt.
                """, userInput, style.prompt(), identityPart);

        try {
            String jsonOutput = chatClient.prompt()
                    .system("You are a helpful AI Director.")
                    .user(systemPrompt)
                    .call()
                    .content();

            // Odstranění markdown bloků z JSON výstupu // Strip markdown fences from JSON output
            if (jsonOutput.contains("```json")) {
                jsonOutput = jsonOutput.replace("```json", "").replace("```", "");
            } else if (jsonOutput.contains("```")) {
                jsonOutput = jsonOutput.replace("```", "");
            }

            return objectMapper.readValue(jsonOutput, DirectorResponse.class);

        } catch (Exception e) {
            // Záložní plán: sestavení promptu ze šablony bez AI // Fallback: build prompt from template without AI
            try {
                String safeInput = userInput.replace("\"", "'").replace("\n", " ");
                String visual = String.format("A high-quality %s scene. Subject: %s. Style details: %s",
                        style.name(), safeInput, style.prompt());
                String negative = (style.negativePrompt() == null || style.negativePrompt().isBlank())
                        ? "blurry, lowres, bad anatomy, bad hands, text, error"
                        : style.negativePrompt();
                String dynamicMock = String.format(
                        "{\"visual_prompt\": \"%s\", \"negative_prompt\": \"%s\"}", visual, negative);
                return objectMapper.readValue(dynamicMock, DirectorResponse.class);
            } catch (Exception ex) {
                throw new RuntimeException("Fallback failed", ex);
            }
        }
    }
}
