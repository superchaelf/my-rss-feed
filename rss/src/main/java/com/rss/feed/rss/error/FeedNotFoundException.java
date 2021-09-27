package com.rss.feed.rss.error;

/**
 * @author chaimaeelassaoui
 *
 */
public class FeedNotFoundException extends RuntimeException{

    /**
	 * 
	 */
	private static final long serialVersionUID = 1L;

	public FeedNotFoundException(String exception) {
        super(exception);
    }
}
