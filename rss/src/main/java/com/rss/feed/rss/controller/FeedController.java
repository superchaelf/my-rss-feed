package com.rss.feed.rss.controller;

import com.rss.feed.rss.model.Feed;
import com.rss.feed.rss.payload.request.FeedRequest;
import com.rss.feed.rss.payload.response.FeedResponse;
import com.rss.feed.rss.service.FeedService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

/**
 * @author chaimaeelassaoui
 * Feed Controller
 *
 */
@RestController
public class FeedController implements FeedApi{

    @Autowired
    private FeedService feedService;

    @PostMapping("/feed")
    @Override
    public Feed save(@Valid @RequestBody FeedRequest feed) {
        return this.feedService.save(feed);
    }

    @GetMapping("/feeds")
    @Override
    public List<Feed> getFeeds() {
        return this.feedService.getFeeds();
    }

    @GetMapping("/feed/{id}")
    @Override
    public FeedResponse getFeedById(@PathVariable String id) {
        return this.feedService.getFeedById(id);
    }

    @DeleteMapping("/feed/{id}")
	@Override
	public void deleteFeedById(@PathVariable String id) {
		this.feedService.deleteFeedById(id);
	}
    
    @PutMapping("/feed/{id}")
	@Override
	public Feed update(@PathVariable String id, @RequestBody Feed feed) {
		return this.feedService.update(id,feed);
	}
}
