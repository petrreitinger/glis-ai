package com.glis.util;

import com.glis.exception.InsufficientCreditsException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

// Testy kreditového systému // Tests for credit guard system
class CreditGuardTest {

    private CreditGuard creditGuard;

    @BeforeEach
    void setUp() {
        creditGuard = new CreditGuard();
    }

    @Test
    void checkCredits_sufficientCredits_doesNotThrow() {
        assertDoesNotThrow(() -> creditGuard.checkCredits("default-user", 10));
    }

    @Test
    void checkCredits_insufficientCredits_throwsException() {
        assertThrows(InsufficientCreditsException.class,
                () -> creditGuard.checkCredits("default-user", 9999));
    }

    @Test
    void checkCredits_unknownUser_throwsException() {
        assertThrows(InsufficientCreditsException.class,
                () -> creditGuard.checkCredits("unknown-user", 1));
    }

    @Test
    void deductCredits_reducesBalance() {
        // Výchozí stav: 1000 kreditů // Default: 1000 credits
        creditGuard.deductCredits("default-user", 500);
        // Stále dost na 500 // Still enough for 500
        assertDoesNotThrow(() -> creditGuard.checkCredits("default-user", 500));
        // Ale ne na 501 // But not for 501
        assertThrows(InsufficientCreditsException.class,
                () -> creditGuard.checkCredits("default-user", 501));
    }

    @Test
    void deductCredits_multipleDeductions_accumulateCorrectly() {
        creditGuard.deductCredits("default-user", 300);
        creditGuard.deductCredits("default-user", 300);
        creditGuard.deductCredits("default-user", 300);
        // 1000 - 900 = 100 zbývá // 1000 - 900 = 100 remaining
        assertDoesNotThrow(() -> creditGuard.checkCredits("default-user", 100));
        assertThrows(InsufficientCreditsException.class,
                () -> creditGuard.checkCredits("default-user", 101));
    }
}
