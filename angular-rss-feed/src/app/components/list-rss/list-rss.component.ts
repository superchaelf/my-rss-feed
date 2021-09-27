import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { IFeed } from 'src/app/models/feed/feed.model';
import { FeedService } from 'src/app/services/feed/feed.service';

@Component({
  selector: 'app-list-rss',
  templateUrl: './list-rss.component.html',
  styleUrls: ['./list-rss.component.scss']
})
export class ListRssComponent implements OnInit {

  rows! : IFeed[];
  loadingIndicator: boolean = true;
  reorderable : boolean = true;
  feedName : string = '';

  ColumnMode = ColumnMode;

  columns = [
    { name: 'List of feeds', prop : 'feedName'}
  ];

  constructor(private feedService : FeedService, public activeModal: NgbActiveModal, public modalService : NgbModal, private router : Router) {
      this.getFeeds();
     
   }

  ngOnInit(): void {
  }

  getFeeds() {
    this.feedService.getFeeds().subscribe(data => {
      this.rows = data;
      setTimeout(() => {
        this.loadingIndicator = false;
      }, 1500);
    })
  }

  onDelete($event : IFeed, content : any){
    this.feedName = $event.feedName;
    this.modalService.open(content).result.then(result => {
      if(result) {
        this.feedService.delete($event.id);
        this.getFeeds();
      }
    }).catch((res) => res);
  }

  onUpdate($event : IFeed){
    this.router.navigate(['/configuration', $event.id]);
   
  }

}
