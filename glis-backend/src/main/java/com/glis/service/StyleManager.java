package com.glis.service;

import com.glis.model.StylePreset;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

// Správce vestavěných vizuálních stylů pro generování videa // Manager of built-in visual styles for video generation
@Service
public class StyleManager {

    private final List<StylePreset> presets = List.of(
            new StylePreset("90s-anime", "90s Anime",
                    "1990s anime style, cel shaded, high contrast, retro aesthetic, studio ghibli vibe, hand drawn.",
                    "3d, cgi, modern, realistic, photorealistic, 4k, octane render, low quality, bad anatomy"),
            new StylePreset("kids-animation", "Kids Animation",
                    "3D pixar style, bright vibrant colors, soft lighting, cute proportions, smooth clay texture.",
                    "2d, anime, sketch, drawing, dark, scary, gritty, realistic, violence, low resolution"),
            new StylePreset("creepy-pasta", "Creepy Pasta",
                    "VHS footage, glitch effect, unsettling atmosphere, liminal space, dark shadows, found footage style.",
                    "cute, bright, happy, colorful, cartoon, anime, clean, sharp, clear, 4k, hd, smooth"),
            new StylePreset("cinematic-realism", "Cinematic Realism",
                    "4k, photorealistic, 35mm lens, depth of field, raw footage.",
                    "cartoon, anime, 3d, cgi, painting, drawing, sketch, low quality, blurry, watermark"),
            new StylePreset("lofi", "Lofi",
                    "Lofi 2D animation style, hand-drawn anime aesthetic, cozy atmosphere, rain on window, pastel colors, relaxed vibe, slight film grain, flat shaded.",
                    "3d, cgi, realistic, photorealistic, high contrast, vibrant, action, scary"),
            new StylePreset("caricature", "Caricature",
                    "Exaggerated caricature style, distorted features, funny proportions, internet meme aesthetic, 3D clay surrealism, wide angle lens close-up.",
                    "normal, symmetrical, beautiful, handsome, photorealistic, serious, boring"));

    public List<StylePreset> getAllStyles() {
        return presets;
    }

    public Optional<StylePreset> getStyleById(String id) {
        return presets.stream().filter(style -> style.id().equals(id)).findFirst();
    }
}
