package com.example.demo.validators;

import jakarta.validation.ValidationException;

public class EmailValidator {
    private static final String EMAIL_REGEX = "^[A-Za-z][A-Za-z0-9+_.-]*@[A-Za-z0-9.-]+\\.[A-Za-z]{2,3}$";

    public static void isValidEmail(String email) throws ValidationException {
        if(email==null || !email.matches(EMAIL_REGEX)){
            throw new ValidationException("Invalid email address");
        }
    }
}
