package com.glis.util;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

// Testy generování JWT tokenu pro Kling API // Tests for Kling API JWT token generation
class KlingAuthUtilTest {

    private final KlingAuthUtil authUtil = new KlingAuthUtil();

    @Test
    void generateToken_returnsValidJwtFormat() {
        // JWT musí mít 3 části oddělené tečkami // JWT must have 3 dot-separated parts
        String token = authUtil.generateToken("test-access-key", "test-secret-key-that-is-long-enough-for-hmac-256");
        assertNotNull(token);
        String[] parts = token.split("\\.");
        assertEquals(3, parts.length, "JWT should have 3 parts: header.payload.signature");
    }

    @Test
    void generateToken_differentKeys_produceDifferentTokens() {
        String token1 = authUtil.generateToken("key1", "secret-key-that-is-long-enough-for-hmac-sha256-algo");
        String token2 = authUtil.generateToken("key2", "secret-key-that-is-long-enough-for-hmac-sha256-algo");
        assertNotEquals(token1, token2);
    }

    @Test
    void generateToken_sameKeys_produceDifferentTokens_dueToDifferentTimestamps() throws InterruptedException {
        String secret = "secret-key-that-is-long-enough-for-hmac-sha256-algo";
        String token1 = authUtil.generateToken("key", secret);
        Thread.sleep(10);
        String token2 = authUtil.generateToken("key", secret);
        // Tokeny se liší díky odlišnému času vytvoření // Tokens differ due to different creation timestamps
        assertNotEquals(token1, token2);
    }
}
