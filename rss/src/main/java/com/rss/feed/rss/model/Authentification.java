/**
 * 
 */
package com.rss.feed.rss.model;

/**
 * @author chaimaeelassaoui
 * Authentification Model
 *
 */
public class Authentification {
	
	private String userame;
	
	private String password;
	
	private String userEmail;
	
	public Authentification() {}

	public Authentification(String userEmail) {
		super();
		this.userEmail = userEmail;
	}

	public Authentification(String userame, String password) {
		this.userame = userame;
		this.password = password;
	}

	public String getUserame() {
		return userame;
	}

	public void setUserame(String userame) {
		this.userame = userame;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public String getUserEmail() {
		return userEmail;
	}

	public void setUserEmail(String userEmail) {
		this.userEmail = userEmail;
	}
	
	

}
