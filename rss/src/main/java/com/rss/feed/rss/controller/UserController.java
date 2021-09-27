package com.rss.feed.rss.controller;

import com.rss.feed.rss.model.User;

import com.rss.feed.rss.payload.request.SignupRequest;
import com.rss.feed.rss.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

/**
 * @author chaimaeelassaoui
 * User Controller
 *
 */

@RestController
public class UserController implements UserApi{

    @Autowired
    private UserService userService;

    @PostMapping("/user")
    @Override
    public User save(@RequestBody @Valid SignupRequest user) {
        return this.userService.save(user);
    }

    @GetMapping("/users")
    @Override
    public List<User> getUsers() {
        return this.userService.getUsers();
    }

    @GetMapping("/user/{id}")
    @Override
    public User getUserById(@PathVariable String id) {
        return this.userService.getUserById(id);
    }
}
