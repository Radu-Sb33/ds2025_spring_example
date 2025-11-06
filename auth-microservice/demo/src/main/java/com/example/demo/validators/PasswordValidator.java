package com.example.demo.validators;

import jakarta.validation.ValidationException;

public class PasswordValidator {

    public static void isValidPassword(String password) throws ValidationException {
        if (password == null) {
            throw new ValidationException("Password cannot be empty");
        }
        if (password.length() < 8) {
            throw new ValidationException("Password length must be at least 8 characters");
        }
        if (!containsUppercase(password)) {
            throw new ValidationException("Password must contain at least one uppercase character");
        }
        if (!containsDigit(password)) {
            throw new ValidationException("Password must contain at least one digit");
        }
        if (!containsSpecialCharacter(password)) {
            throw new ValidationException("Password must contain at least one special character");
        }
    }

    private static boolean containsUppercase(String str) {
        return str != null && str.chars().anyMatch(Character::isUpperCase);
    }

    private static boolean containsDigit(String str) {
        return str != null && str.chars().anyMatch(Character::isDigit);
    }

    private static boolean containsSpecialCharacter(String str) {
        return str != null && str.matches(".*[^a-zA-Z0-9].*");
    }

}
