package com.rss.feed.rss.repository;


import com.rss.feed.rss.model.ERole;
import com.rss.feed.rss.model.Role;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
/**
 * @author chaimaeelassaoui
 *
 */
@Repository
public interface RoleRepository extends MongoRepository<Role, String> {
  Optional<Role> findByName(ERole name);
}
