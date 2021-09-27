package com.rss.feed.rss.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.HashSet;
import java.util.Set;
/**
 * @author chaimaeelassaoui
 * User Model
 *
 */
@Document(collection = "users")
public class User  {

    @Id
    private String id ;

    @Indexed(unique=true)
    private String username;

    private String password;

    @Indexed(unique=true)
    private String userEmail;


    private String jwt;

	@DBRef
	private Set<Role> roles = new HashSet<>();

	public User(String id, String username, String password, String userEmail) {
		this.id = id;
		this.username = username;
		this.password = password;
		this.userEmail = userEmail;
	}


	public User() {
    }

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public void setUsername(String username) {
		this.username = username;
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


	public String getJwt() {
		return jwt;
	}

	public void setJwt(String jwt) {
		this.jwt = jwt;
	}

	public String getUsername() {
		return username;
	}

	public String getPassword() {
		return password;
	}

	public Set<Role> getRoles() {
		return roles;
	}

	public void setRoles(Set<Role> roles) {
		this.roles = roles;
	}

}
