package com.rss.feed.rss.service;
import com.rss.feed.rss.error.FeedNotFoundException;
import com.rss.feed.rss.mappers.XmlToJson;
import com.rss.feed.rss.model.Feed;
import com.rss.feed.rss.payload.request.FeedRequest;
import com.rss.feed.rss.payload.response.FeedItemResponse;
import com.rss.feed.rss.payload.response.FeedResponse;
import com.rss.feed.rss.repository.FeedRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.web.client.RestTemplateBuilder;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.client.RestTemplate;
import java.util.List;
import java.util.Optional;

/**
 * @author chaimaeelassaoui
 * Feed Service imlementation
 *
 */
@Service
public class FeedServiceImpl implements FeedService{



    @Autowired
    private FeedRepository feedRepository;

    @Override
    public Feed save(FeedRequest feed) {
    	Feed feed_to_insert = new Feed();
    	feed_to_insert.setFeedName(feed.getFeedName());
    	feed_to_insert.setFeedUrl(feed.getFeedUrl());
    	feed_to_insert.setFeedPeriodicity(feed.getFeedPeriodicity());
    	feed_to_insert.setFeedPeriodicityUnit(feed.getFeedPeriodicityUnit());
        return this.feedRepository.save(feed_to_insert);
    }

    @Override
    public List<Feed> getFeeds() {
        return this.feedRepository.findAll();
    }

    @Override
    public FeedResponse getFeedById(@PathVariable String id) {
        Optional<Feed> feedOptional =  this.feedRepository.findById(id);

		if(feedOptional.isPresent()){
			RestTemplateBuilder restTemplateBuilder = new RestTemplateBuilder();
			RestTemplate restTemplate = restTemplateBuilder.build();
			String result = restTemplate.getForObject(feedOptional.get().getFeedUrl(),String.class);

			XmlToJson xmlToJson = new XmlToJson(result);
			List<FeedItemResponse> feedItemResponseList = xmlToJson.convertXmlToJson();
			FeedResponse feedResponse = new FeedResponse(
					feedOptional.get().getId(),
					feedOptional.get().getFeedName(),
					feedOptional.get().getFeedUrl(),
					feedOptional.get().getFeedPeriodicity(),
					feedOptional.get().getFeedPeriodicityUnit(),
					feedItemResponseList);

			return feedResponse;
		}

			throw new FeedNotFoundException("Feed fot found");
    }

	@Override
	public void deleteFeedById(@PathVariable String id) {
		this.feedRepository.deleteById(id);
	}

	@Override
	public Feed update(String id, Feed feed) {
		Optional<Feed> feedOptional =  this.feedRepository.findById(id);
		if(feedOptional.isPresent()) {
			Feed feedUpdated = new Feed();
			feedUpdated.setId(id);
			feedUpdated.setFeedName(feed.getFeedName());
			feedUpdated.setFeedUrl(feed.getFeedUrl());
			feedUpdated.setFeedPeriodicity(feed.getFeedPeriodicity());
			feedUpdated.setFeedPeriodicityUnit(feed.getFeedPeriodicityUnit());
			return this.feedRepository.save(feedUpdated);
		}
		
		throw new FeedNotFoundException("Feed fot updated");
	}
}
