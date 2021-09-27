import { Component, OnInit } from '@angular/core';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { Observable, OperatorFunction } from 'rxjs';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { IFeedsResult } from 'src/app/models/feed/feed.model';
import { FeedService } from 'src/app/services/feed/feed.service';

export interface IFeedName {
  id: string;
  value: string;
}

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent implements OnInit {

  model: any;
  feedsName: IFeedName[] = [];
  rows: IFeedsResult[] = [];
  loadingIndicator: boolean = true;
  reorderable: boolean = true;
  isSearchFinish: boolean = false;

  ColumnMode = ColumnMode;

  columns = [
    { name: 'Title', prop: 'title' },
    { name: 'Publication Date', prop: 'pubDate' },
    
  ];

  constructor(private feedService: FeedService) {
    this.getFeeds();
  }

  ngOnInit(): void {
  }

  formatter = (result: IFeedName) => result.value.toUpperCase();

  getFeeds() {
    this.feedService.getFeeds().subscribe(result => {
      this.feedsName = result.map(value => { return { id: value.id, value: value.feedName } });
    })
  }

  search: OperatorFunction<string, readonly IFeedName[]> = (text$: Observable<string>) =>
    text$.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map(term => term === '' ? []
        : this.feedsName.filter(v => v.value.toLowerCase().indexOf(term.toLowerCase()) > -1).slice(0, 10))
    )

  selectedItem($event: any) {
    this.feedService.getFeedById($event.item.id).subscribe(result => {
      if (result.feeds) {
        this.rows = result.feeds;
        setTimeout(() => {
          this.loadingIndicator = false;
        }, 1500);
        this.isSearchFinish = true;
      }
    })
  }

  onSelect($event : IFeedsResult){
    const data = $event;
    window.location.href = data.link;
  }

}
