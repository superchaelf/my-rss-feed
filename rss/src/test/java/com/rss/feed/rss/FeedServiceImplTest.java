package com.rss.feed.rss;


import static org.junit.Assert.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;

import com.rss.feed.rss.mappers.XmlToJson;
import com.rss.feed.rss.model.Feed;
import com.rss.feed.rss.payload.request.FeedRequest;
import com.rss.feed.rss.payload.response.FeedItemResponse;
import com.rss.feed.rss.payload.response.FeedResponse;
import com.rss.feed.rss.repository.FeedRepository;
import com.rss.feed.rss.service.FeedServiceImpl;
import org.junit.Before;
import org.junit.Test;
import org.mockito.ArgumentMatchers;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.junit.runner.RunWith;
import org.mockito.junit.MockitoJUnitRunner;

import org.mockito.MockitoAnnotations;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@RunWith(MockitoJUnitRunner.class)
public class FeedServiceImplTest {

    @InjectMocks
    FeedServiceImpl feedService ;

    @Mock
    FeedRepository feedRepository;


    @Before
    public  void init(){
        MockitoAnnotations.initMocks(this);
    }

    @Test
    public void saveFeed(){
        FeedRequest feedRequest = new FeedRequest("Intelleji", "https://www.wired.com/feed/category/science/latest/rss" , 3 , "min");
        Feed expectedFedd = new Feed("Intelleji", "https://www.wired.com/feed/category/science/latest/rss" , 3 , "min");
        when(this.feedRepository.save(any(Feed.class))).thenReturn(expectedFedd);

        Feed responseFeed = this.feedService.save(feedRequest);
        assertEquals(responseFeed.getFeedName(),expectedFedd.getFeedName());

    }

    @Test
    public void getFeeds(){
        List<Feed> expectedListFedd = new ArrayList<>();
        expectedListFedd.add(new Feed("Intelleji", "https://www.wired.com/feed/category/science/latest/rss" , 3 , "min"));
        when(this.feedRepository.findAll()).thenReturn(expectedListFedd);

        List<Feed> responsesFeed = this.feedService.getFeeds();
        assertEquals(responsesFeed.size(),1);

    }

}
