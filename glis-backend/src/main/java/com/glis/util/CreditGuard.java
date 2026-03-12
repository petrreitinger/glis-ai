package com.glis.util;

import com.glis.exception.InsufficientCreditsException;
import org.springframework.stereotype.Component;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

// Sledování a vynucování kreditového limitu uživatelů // Track and enforce per-user credit limits
@Component
public class CreditGuard {

    private final Map<String, Integer> userCredits = new ConcurrentHashMap<>();

    public CreditGuard() {
        userCredits.put("default-user", 1000); // Testovací kredity // Mock credits
    }

    public void checkCredits(String userId, int estimatedCost) {
        int credits = userCredits.getOrDefault(userId, 0);
        if (credits < estimatedCost) {
            throw new InsufficientCreditsException(
                    "Insufficient credits. Required: " + estimatedCost + ", Available: " + credits);
        }
    }

    public void deductCredits(String userId, int cost) {
        // Odečtení kreditů po úspěšném spuštění úlohy // Deduct credits after successfully starting a task
        userCredits.computeIfPresent(userId, (k, v) -> v - cost);
    }
}
