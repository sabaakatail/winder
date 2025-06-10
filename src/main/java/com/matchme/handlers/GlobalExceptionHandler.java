package com.matchme.handlers;

import com.matchme.exceptions.ResourceNotFoundException;
import com.matchme.exceptions.UserAlreadyExistException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // This is a reusable "template" method
    // Build a structured error response body as a Map and wraps it in a ResponseEntity
    private ResponseEntity<Object> buildErrorResponse(Exception exception, HttpStatus status) {
        // Create a Map to build the JSON body directly
        Map<String, Object> body = new HashMap<>();
        body.put("timestamp", System.currentTimeMillis());
        body.put("status", status.value());
        body.put("error", status.getReasonPhrase()); // "Conflict", "Not Found"
        body.put("message", exception.getMessage()); // The specific error message from the exception
        // Return the Map as the response body with the given status
        return new ResponseEntity<>(body, status);
    }

    // Handler for UserAlreadyExistException
    @ExceptionHandler(UserAlreadyExistException.class)
    public ResponseEntity<Object> handleUserAlreadyExist(UserAlreadyExistException ex) {
        return buildErrorResponse(ex, HttpStatus.CONFLICT); // Return 409
    }

    // Handler for ResourceNotFoundException
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<Object> handleResourceNotFound(ResourceNotFoundException ex) {
        return buildErrorResponse(ex, HttpStatus.NOT_FOUND); // Return 404
    }

    // Handler for login failures
    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<Object> handleBadCredentials(BadCredentialsException ex) {
        return buildErrorResponse(ex, HttpStatus.UNAUTHORIZED); // Return 401
    }



}
