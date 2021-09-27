import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ToastrService } from 'ngx-toastr';
import { Observable, of } from 'rxjs';
import { IFeed } from 'src/app/models/feed/feed.model';
import { FeedService } from 'src/app/services/feed/feed.service';

import { IFeedName, SearchComponent } from './search.component';

describe('SearchComponent', () => {
  let component: SearchComponent;
  let fixture: ComponentFixture<SearchComponent>;
  let service: FeedService;
  let httpTestingController: HttpTestingController;
  let feeds : IFeed[];
  let items : {item : IFeedName[]} = {item : []};

  const toastrService = {
    success: (message?: string, title?: string) => { },
    error: (message?: string, title?: string) => { }
  };


  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchComponent ],
      imports : [ HttpClientTestingModule, RouterTestingModule ],
      providers : [
        { provide: ToastrService, useValue: toastrService }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SearchComponent);
    component = fixture.componentInstance;
    feeds = [{
      "id" : "1",
      "feedName" : "GitHub",
      "feedUrl" : "github.com",
      "feedPeriodicity" : 1,
      "feedPeriodicityUnit" : "hour"
  }] as IFeed[];
    service = TestBed.inject(FeedService);
    httpTestingController = TestBed.inject(HttpTestingController);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should get feeds', () => {
    spyOn(service, 'getFeeds').and.callFake(() => {
     return of(feeds);
   });
   component.getFeeds();
   expect(service.getFeeds).toHaveBeenCalledWith();
   });

   it('should get selected item', () => {
    items.item.push({id : "1",value : "test"});
    component.rows = [];
    spyOn(service, 'getFeedById').and.callFake(() => {
     return of(feeds[0]);
   });
   
   component.selectedItem(items);
   });

   it('should format', () => {
   let result : IFeedName = {id:"1", value:"test"};
   component.formatter(result);
   });
});
