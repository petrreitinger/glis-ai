package com.glis.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

// Konfigurace přístupu k Kling AI API // Kling AI API access configuration
@Configuration
@ConfigurationProperties(prefix = "kling")
public class KlingConfig {

    private String accessKey;
    private String secretKey;
    private String baseUrl;

    public String getAccessKey() { return accessKey; }
    public void setAccessKey(String accessKey) { this.accessKey = accessKey; }

    public String getSecretKey() { return secretKey; }
    public void setSecretKey(String secretKey) { this.secretKey = secretKey; }

    public String getBaseUrl() { return baseUrl; }
    public void setBaseUrl(String baseUrl) { this.baseUrl = baseUrl; }
}
