package com.glis.util;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

// Generátor JWT tokenů pro autentizaci požadavků na Kling API // JWT token generator for authenticating Kling API requests
@Component
public class KlingAuthUtil {

    public String generateToken(String accessKey, String secretKey) {
        long nowMillis = System.currentTimeMillis();
        Date now = new Date(nowMillis);
        Date exp = new Date(nowMillis + 1800000); // Platnost 30 minut // 30 minutes validity
        Date nbf = new Date(nowMillis - 5000);    // Tolerance 5 sekund // 5 seconds leeway

        SecretKey key = Keys.hmacShaKeyFor(secretKey.getBytes(StandardCharsets.UTF_8));

        Map<String, Object> headers = new HashMap<>();
        headers.put("alg", "HS256");
        headers.put("typ", "JWT");

        return Jwts.builder()
                .header().add(headers).and()
                .issuer(accessKey)
                .expiration(exp)
                .notBefore(nbf)
                .signWith(key)
                .compact();
    }
}
