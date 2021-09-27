/**
 * 
 */
package com.rss.feed.rss.service;

import com.rss.feed.rss.model.Authentification;
import com.rss.feed.rss.model.User;

/**
 * @author chaimaeelassaoui
 *
 */
public interface AuthentificationService {

	User login(Authentification authentification);
}
