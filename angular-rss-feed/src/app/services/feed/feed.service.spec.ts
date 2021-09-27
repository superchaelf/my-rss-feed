import { HttpClientModule, HttpResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { FeedService } from './feed.service';
import { IFeed } from 'src/app/models/feed/feed.model';
import { ToastrService } from 'ngx-toastr';

describe('FeedService', () => {
  let service: FeedService;
  let httpTestingController: HttpTestingController;
  let feeds : IFeed[];

  const toastrService = {
    success: (message?: string, title?: string) => { },
    error: (message?: string, title?: string) => { }
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports : [ RouterTestingModule, HttpClientTestingModule ],
      providers: [ FeedService ,
        { provide: ToastrService, useValue: toastrService }]
    });
    feeds = [{
      "id" : "1",
      "feedName" : "GitHub",
      "feedUrl" : "github.com",
      "feedPeriodicity" : 1,
      "feedPeriodicityUnit" : "hour"
  }] as IFeed[];
    service = TestBed.inject(FeedService);
    httpTestingController = TestBed.inject(HttpTestingController);

  });

  
  afterEach(() => {
      httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return all feeds', (done) => {
    service.getFeeds().subscribe(
      (data ) => { 
        data = [{
          "id" : "1",
          "feedName" : "GitHub",
          "feedUrl" : "github.com",
          "feedPeriodicity" : 1,
          "feedPeriodicityUnit" : "hour"
      }] as IFeed[];
          expect(data).toEqual(feeds);
          done();
      })

    const request = httpTestingController.expectOne('http://localhost:8080/feeds');
    request.event(new HttpResponse<boolean>({body: true}));
  });

  it('should save feed', (done) => {
    service.save(feeds[0]).subscribe(
      (data ) => { 
        data = [{
          "id" : "1",
          "feedName" : "GitHub",
          "feedUrl" : "github.com",
          "feedPeriodicity" : 1,
          "feedPeriodicityUnit" : "hour"
      }] as IFeed[];
          expect(data).toEqual(feeds);
          done();
      })

    const request = httpTestingController.expectOne('http://localhost:8080/feed');
    request.event(new HttpResponse<boolean>({body: true}));
  });

  it('should get feed by id', (done) => {
    service.getFeedById(feeds[0].id).subscribe(
      (data ) => { 
        data = {
          "id" : "1",
          "feedName" : "GitHub",
          "feedUrl" : "github.com",
          "feedPeriodicity" : 1,
          "feedPeriodicityUnit" : "hour"
      } as IFeed;
          expect(data).toEqual(feeds[0]);
          done();
      })

    const request = httpTestingController.expectOne('http://localhost:8080/feed/1');
    request.event(new HttpResponse<boolean>({body: true}));
  });

  it('should update feed by id', (done) => {
    service.update(feeds[0].id, feeds[0]).subscribe(
      (data ) => { 
          expect(data).toBeTrue();
          done();
      })

    const request = httpTestingController.expectOne('http://localhost:8080/feed/1');
    request.event(new HttpResponse<boolean>({body: true}));
  });

  it('should delete feed by id successfully', () => {
    service.delete(feeds[0].id);

    const request = httpTestingController.expectOne('http://localhost:8080/feed/1');
    request.event(new HttpResponse<boolean>({body: true}));
  });

  
});
