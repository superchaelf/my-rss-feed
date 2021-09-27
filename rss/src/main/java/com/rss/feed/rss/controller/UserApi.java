package com.rss.feed.rss.controller;

import com.rss.feed.rss.model.User;
import com.rss.feed.rss.payload.request.SignupRequest;

import java.util.List;

public interface UserApi {

    User save(SignupRequest user);

    List<User> getUsers();

    User getUserById(String id);
}
