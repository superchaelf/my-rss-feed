/**
 * 
 */
package com.rss.feed.rss.controller;

import com.rss.feed.rss.model.Authentification;
import com.rss.feed.rss.model.User;
import com.rss.feed.rss.payload.request.LoginRequest;
import com.rss.feed.rss.payload.response.JwtResponse;

/**
 * @author chaimaeelassaoui
 *
 */
public interface AuthentificationApi {

	JwtResponse login(LoginRequest authentification);

}
