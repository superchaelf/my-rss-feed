package com.rss.feed.rss.repository;

import com.rss.feed.rss.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;
/**
 * @author chaimaeelassaoui
 * Feed Service imlementation
 *
 */
public interface UserRepository extends MongoRepository<User,String> {
	
	User findByUsernameAndPassword(String username, String password);
	User findByUsername(String username);
}
