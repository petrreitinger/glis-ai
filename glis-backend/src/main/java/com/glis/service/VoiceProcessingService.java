package com.glis.service;

import com.glis.model.VoiceResponse;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.converter.BeanOutputConverter;
import org.springframework.ai.model.Media;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

// Zpracování hlasového záznamu pomocí Vertex AI Gemini // Process voice recording using Vertex AI Gemini
@Service
public class VoiceProcessingService {

    private final ChatClient chatClient;

    public VoiceProcessingService(ChatClient.Builder chatClientBuilder) {
        this.chatClient = chatClientBuilder.build();
    }

    public VoiceResponse processVoice(MultipartFile file) throws IOException {
        var outputConverter = new BeanOutputConverter<>(VoiceResponse.class);
        Resource audioResource = new ByteArrayResource(file.getBytes());

        // Určení MIME typu audia, výchozí audio/wav // Determine audio MIME type, default to audio/wav
        String mimeType = file.getContentType() != null ? file.getContentType() : "audio/wav";
        Media audioMedia = new Media(org.springframework.util.MimeType.valueOf(mimeType), audioResource);

        String promptText = """
                Listen to this diary entry. Extract the transcript.
                Then, analyze the emotional tone (e.g., Nostalgic, Urgent, Calm).
                Finally, write a detailed 10-second visual prompt for Veo 3.1 that matches this mood.

                {format}
                """;

        // Odeslání audia a promptu do Gemini, převod odpovědi na VoiceResponse // Send audio and prompt to Gemini, convert response to VoiceResponse
        String response = chatClient.prompt()
                .user(u -> u.text(promptText)
                        .media(audioMedia)
                        .param("format", outputConverter.getFormat()))
                .call()
                .content();

        return outputConverter.convert(response);
    }
}
