package com.rss.feed.rss.mappers;
import com.rss.feed.rss.payload.response.FeedItemResponse;
import org.json.JSONObject;
import org.json.XML;

import java.util.ArrayList;
import java.util.List;

public class XmlToJson {

    private String xml;

    public XmlToJson(String xml) { this.xml = xml; }

    public XmlToJson() {  }

    public String getXml() { return xml; }

    public void setXml(String xml) { this.xml = xml; }

    public List<FeedItemResponse> convertXmlToJson() {
            JSONObject jsonObject = XML.toJSONObject(this.xml);
            List<FeedItemResponse> feedItemResponseList = new ArrayList<>();
            if(jsonObject.has("rss") && jsonObject.optJSONObject("rss").has("channel") ){
                JSONObject rss = jsonObject.optJSONObject("rss");
                for(int i = 0 ; i < rss.optJSONObject("channel").optJSONArray("item").length() ; i++) {
                    if(
                            rss.optJSONObject("channel").optJSONArray("item").getJSONObject(i).has("link") &&
                            rss.optJSONObject("channel").optJSONArray("item").getJSONObject(i).has("title") &&
                            rss.optJSONObject("channel").optJSONArray("item").getJSONObject(i).has("pubDate") )
                    feedItemResponseList.add(new FeedItemResponse(
                            rss.optJSONObject("channel").optJSONArray("item").getJSONObject(i).getString("title") ,
                            rss.optJSONObject("channel").optJSONArray("item").getJSONObject(i).getString("pubDate") ,
                            rss.optJSONObject("channel").optJSONArray("item").getJSONObject(i).getString("link") ));
                }
                return  feedItemResponseList;
            }
            return  null;

    }
}
