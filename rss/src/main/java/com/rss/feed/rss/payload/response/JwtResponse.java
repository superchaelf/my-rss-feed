package com.rss.feed.rss.payload.response;

/**
 * @author chaimaeelassaoui
 *
 */

public class JwtResponse {
	private String token;
	private String id;
	private String username;
	private String email;
	private String roles;

	public JwtResponse(String accessToken, String id, String username, String email, String roles) {
		this.token = accessToken;
		this.id = id;
		this.username = username;
		this.email = email;
		this.roles = roles;
	}

	public String getAccessToken() {
		return token;
	}

	public void setAccessToken(String accessToken) {
		this.token = accessToken;
	}

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getRoles() {
		return roles;
	}
}
