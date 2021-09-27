/**
 * 
 */
package com.rss.feed.rss.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.rss.feed.rss.model.Authentification;
import com.rss.feed.rss.model.User;
import com.rss.feed.rss.repository.UserRepository;

/**
 * @author chaimaeelassaoui
 *
 */
@Service
public class AuthentificationServiceImpl implements AuthentificationService{
	
	@Autowired
	private UserRepository userRepository;



	@Override
	public User login(Authentification authentification) {
		return this.userRepository.findByUsernameAndPassword(authentification.getUserame(), authentification.getPassword());
	}

}
