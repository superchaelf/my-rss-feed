import { Routes } from '@angular/router';
import { ConfigurationComponent } from '../configuration/configuration.component';
import { FeedComponent } from '../feed/feed.component';
import { ListRssComponent } from '../list-rss/list-rss.component';
import { SearchComponent } from '../search/search.component';

export const HomeRoutes: Routes = [
  {path: "search" , component : SearchComponent},
  {path: "feed" , component : FeedComponent},
  {path: "configuration", component : ConfigurationComponent},
  {path: "configuration/:id", component : ConfigurationComponent},
  {path: "list", component : ListRssComponent}
];
