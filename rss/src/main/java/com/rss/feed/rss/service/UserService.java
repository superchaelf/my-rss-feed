package com.rss.feed.rss.service;

import com.rss.feed.rss.model.User;
import com.rss.feed.rss.payload.request.SignupRequest;

import java.util.List;

public interface UserService {

    User save(SignupRequest user);

    List<User> getUsers();

    User getUserById(String id);
}
