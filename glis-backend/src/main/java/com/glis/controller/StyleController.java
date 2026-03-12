package com.glis.controller;

import com.glis.model.StylePreset;
import com.glis.service.StyleManager;
import org.springframework.web.bind.annotation.*;

import java.util.List;

// Vrací dostupné vizuální styly pro generování videa // Returns available visual styles for video generation
@RestController
@RequestMapping("/api/styles")
@CrossOrigin(origins = "*")
public class StyleController {

    private final StyleManager styleManager;

    public StyleController(StyleManager styleManager) {
        this.styleManager = styleManager;
    }

    @GetMapping
    public List<StylePreset> getStyles() {
        return styleManager.getAllStyles();
    }
}
