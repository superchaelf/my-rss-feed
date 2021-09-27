package com.rss.feed.rss.payload.response;

import java.util.List;

/**
 * @author chaimaeelassaoui
 *
 */

public class FeedResponse {

    private String id;

    private String feedName;

    private String feedUrl;

    private int feedPeriodicity;

    private String feedPeriodicityUnit;

    private List<FeedItemResponse> feeds;

    public FeedResponse(String id, String feedName, String feedUrl, int feedPeriodicity, String feedPeriodicityUnit, List<FeedItemResponse> feeds) {
        this.id = id;
        this.feedName = feedName;
        this.feedUrl = feedUrl;
        this.feedPeriodicity = feedPeriodicity;
        this.feedPeriodicityUnit = feedPeriodicityUnit;
        this.feeds = feeds;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getFeedName() {
        return feedName;
    }

    public void setFeedName(String feedName) {
        this.feedName = feedName;
    }

    public String getFeedUrl() {
        return feedUrl;
    }

    public void setFeedUrl(String feedUrl) {
        this.feedUrl = feedUrl;
    }

    public int getFeedPeriodicity() {
        return feedPeriodicity;
    }

    public void setFeedPeriodicity(int feedPeriodicity) {
        this.feedPeriodicity = feedPeriodicity;
    }

    public String getFeedPeriodicityUnit() {
        return feedPeriodicityUnit;
    }

    public void setFeedPeriodicityUnit(String feedPeriodicityUnit) {
        this.feedPeriodicityUnit = feedPeriodicityUnit;
    }

    public List<FeedItemResponse> getFeeds() {
        return feeds;
    }

    public void setFeeds(List<FeedItemResponse> feeds) {
        this.feeds = feeds;
    }
}
