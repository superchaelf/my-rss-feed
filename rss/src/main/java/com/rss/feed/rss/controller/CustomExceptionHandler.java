package com.rss.feed.rss.controller;

import com.nimbusds.oauth2.sdk.ErrorResponse;
import com.rss.feed.rss.error.ApiError;
import com.rss.feed.rss.error.FeedNotFoundException;
import com.rss.feed.rss.error.UserNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

import java.util.ArrayList;
import java.util.List;

/**
 * @author chaimaeelassaoui
 *	Custom Errors
 */

@ControllerAdvice
public class CustomExceptionHandler extends ResponseEntityExceptionHandler {

    @ExceptionHandler(FeedNotFoundException.class)
    public final ResponseEntity<Object> handleFeedNotFoundException(FeedNotFoundException ex, WebRequest request) {
        List<String> errors = new ArrayList<>();
        errors.add("Feed Not Found");
        String notFound = "Not Found";
        ApiError error = new ApiError(HttpStatus.NOT_FOUND, notFound,errors);
        return new ResponseEntity(error, HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(UserNotFoundException.class)
    public final ResponseEntity<Object> handleUserNotFoundException(UserNotFoundException ex, WebRequest request) {
        List<String> errors = new ArrayList<>();
        errors.add("User Not Found");
        String notFound = "Not Found";
        ApiError error = new ApiError(HttpStatus.NOT_FOUND, notFound,errors);
        return new ResponseEntity(error, HttpStatus.NOT_FOUND);
    }
}
