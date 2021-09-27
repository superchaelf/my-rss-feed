import { Component, OnInit } from '@angular/core';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { IFeed } from 'src/app/models/feed/feed.model';
import { FeedService } from 'src/app/services/feed/feed.service';

@Component({
  selector: 'app-feed',
  templateUrl: './feed.component.html',
  styleUrls: ['./feed.component.scss']
})
export class FeedComponent implements OnInit {

  rows: IFeed[] = [];
  loadingIndicator: boolean = true;
  reorderable : boolean = true;

  ColumnMode = ColumnMode;

  columns = [
    { name: 'List of feeds available', prop : 'feedName'}
  ];

  constructor(private feedService : FeedService) {
    this.getFeeds();
   }

  ngOnInit(): void {
    
  }

  getFeeds() {
    this.feedService.getFeeds().subscribe(result => {
      this.rows = result;
    })
  }

}
