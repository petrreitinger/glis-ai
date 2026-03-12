package com.glis.service;

import com.glis.model.StylePreset;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

// Testy správce vizuálních stylů // Tests for visual style manager
class StyleManagerTest {

    private StyleManager styleManager;

    @BeforeEach
    void setUp() {
        styleManager = new StyleManager();
    }

    @Test
    void getAllStyles_returnsAllPresets() {
        List<StylePreset> styles = styleManager.getAllStyles();
        assertFalse(styles.isEmpty());
        assertEquals(6, styles.size());
    }

    @Test
    void getStyleById_existingId_returnsStyle() {
        Optional<StylePreset> style = styleManager.getStyleById("lofi");
        assertTrue(style.isPresent());
        assertEquals("Lofi", style.get().name());
        assertNotNull(style.get().prompt());
        assertNotNull(style.get().negativePrompt());
    }

    @Test
    void getStyleById_nonExistentId_returnsEmpty() {
        Optional<StylePreset> style = styleManager.getStyleById("nonexistent");
        assertTrue(style.isEmpty());
    }

    @Test
    void allStyles_haveRequiredFields() {
        for (StylePreset style : styleManager.getAllStyles()) {
            assertNotNull(style.id(), "Style ID should not be null");
            assertNotNull(style.name(), "Style name should not be null");
            assertNotNull(style.prompt(), "Style prompt should not be null");
            assertFalse(style.prompt().isBlank(), "Style prompt should not be blank");
        }
    }

    @Test
    void getStyleById_eachKnownId_exists() {
        List<String> expectedIds = List.of("90s-anime", "kids-animation", "creepy-pasta", "cinematic-realism", "lofi", "caricature");
        for (String id : expectedIds) {
            assertTrue(styleManager.getStyleById(id).isPresent(), "Style '" + id + "' should exist");
        }
    }
}
