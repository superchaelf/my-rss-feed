package com.rss.feed.rss.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

/**
 * @author chaimaeelassaoui
 * Feed Model
 *
 */
@Document(collection="feeds")
public class Feed {
    @Id
    private String id;

    private String feedName;

    private String feedUrl;

    private int feedPeriodicity;

    private String feedPeriodicityUnit;
    

    public Feed(String id, String feedName, String feedUrl, int feedPeriodicity, String feedPeriodicityUnit) {
		super();
		this.id = id;
		this.feedName = feedName;
		this.feedUrl = feedUrl;
		this.feedPeriodicity = feedPeriodicity;
		this.feedPeriodicityUnit = feedPeriodicityUnit;
	}

	public Feed(String feedName, String feedUrl, int feedPeriodicity, String feedPeriodicityUnit) {
		super();
		this.feedName = feedName;
		this.feedUrl = feedUrl;
		this.feedPeriodicity = feedPeriodicity;
		this.feedPeriodicityUnit = feedPeriodicityUnit;
	}

	public Feed() {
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

    
}
