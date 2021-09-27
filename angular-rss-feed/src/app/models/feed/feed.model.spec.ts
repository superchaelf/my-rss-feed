import { Feed } from './feed.model';

describe('Feed', () => {
  it('should create an instance', () => {
    expect(new Feed("id","feedName","feedUrl",1,"feedUnit")).toBeTruthy();
  });
});
