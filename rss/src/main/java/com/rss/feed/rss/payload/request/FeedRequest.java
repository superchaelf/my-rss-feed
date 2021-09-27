package com.rss.feed.rss.payload.request;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotEmpty;
import javax.validation.constraints.NotNull;

public class FeedRequest {

    @NotBlank
    @NotNull
    @NotEmpty(message = "feed name is empty")
    private String feedName;

    @NotBlank
    @NotNull
    @NotEmpty(message = "feed url is empty")
    private String feedUrl;

    @NotBlank
    @NotNull
    @NotEmpty(message = "feed periodicity is empty")
    private int feedPeriodicity;

    @NotBlank
    @NotNull
    @NotEmpty(message = "feed periodicity unit is empty")
    private String feedPeriodicityUnit;


    public FeedRequest() {
    }

    public FeedRequest(String feedName, String feedUrl, int feedPeriodicity, String feedPeriodicityUnit) {
        this.feedName = feedName;
        this.feedUrl = feedUrl;
        this.feedPeriodicity = feedPeriodicity;
        this.feedPeriodicityUnit = feedPeriodicityUnit;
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
}
