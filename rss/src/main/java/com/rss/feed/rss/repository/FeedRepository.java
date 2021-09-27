package com.rss.feed.rss.repository;

import com.rss.feed.rss.model.Feed;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
/**
 * @author chaimaeelassaoui
 *
 */
@Repository
public interface FeedRepository extends MongoRepository<Feed,String> {
}
