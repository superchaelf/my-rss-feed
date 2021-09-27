package com.rss.feed.rss.controller;

import com.rss.feed.rss.model.Feed;
import com.rss.feed.rss.payload.request.FeedRequest;
import com.rss.feed.rss.payload.response.FeedResponse;

import java.util.List;

public interface FeedApi {

    Feed save(FeedRequest feed);

    List<Feed> getFeeds();

    FeedResponse getFeedById(String id);
    
    void deleteFeedById(String id);
    
    Feed update(String id, Feed feed);
}
