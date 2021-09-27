/**
 * 
 */
package com.rss.feed.rss.controller;

import com.rss.feed.rss.payload.request.LoginRequest;
import com.rss.feed.rss.payload.response.JwtResponse;
import com.rss.feed.rss.repository.UserRepository;
import com.rss.feed.rss.security.jwt.JwtUtils;
import com.rss.feed.rss.security.services.UserDetailsImpl;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.rss.feed.rss.model.Authentification;
import com.rss.feed.rss.model.User;
import com.rss.feed.rss.service.AuthentificationService;

import javax.validation.Valid;
import java.util.List;
import java.util.stream.Collectors;

/**
 * @author chaimaeelassaoui
 * Authentification Controller
 *
 */
@RestController
public class AuthentificationController implements AuthentificationApi{

	private static final Logger logger = LoggerFactory.getLogger(AuthentificationController.class);

	@Autowired
	AuthenticationManager authenticationManager;

	@Autowired
	UserRepository userRepository;



	@Autowired
	PasswordEncoder encoder;

	@Autowired
	JwtUtils jwtUtils;
	
	@Autowired
	private AuthentificationService authentificationService;
	
	@PostMapping("/login")
	@Override
	public JwtResponse login(@RequestBody @Valid LoginRequest authentification) {
		Authentication authentication = authenticationManager.authenticate(
				new UsernamePasswordAuthenticationToken(authentification.getUsername(), authentification.getPassword()));

		SecurityContextHolder.getContext().setAuthentication(authentication);
		String jwt = jwtUtils.generateJwtToken(authentication);

		UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
		List<String> roles = userDetails.getAuthorities().stream()
				.map(item -> item.getAuthority())
				.collect(Collectors.toList());

		return new JwtResponse(jwt,userDetails.getId(),userDetails.getUsername(),userDetails.getEmail(),roles.size()>0?roles.get(0):null);
	}

}
