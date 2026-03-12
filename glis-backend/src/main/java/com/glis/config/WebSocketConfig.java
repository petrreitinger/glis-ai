package com.glis.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

// Konfigurace WebSocket + plánování pro přenos stavu úloh v reálném čase // WebSocket + scheduling config for real-time task status streaming
@Configuration
@EnableWebSocketMessageBroker
@EnableScheduling
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    @Override
    public void configureMessageBroker(MessageBrokerRegistry config) {
        // Klienti odebírají zprávy z /topic // Clients subscribe to messages from /topic
        config.enableSimpleBroker("/topic");
        config.setApplicationDestinationPrefixes("/app");
    }

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        // SockJS endpoint pro připojení frontendu // SockJS endpoint for frontend connection
        registry.addEndpoint("/ws-glis")
                .setAllowedOriginPatterns("*")
                .withSockJS();
    }
}
