import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { ToastrService } from 'ngx-toastr';
import { of } from 'rxjs';
import { IFeed } from 'src/app/models/feed/feed.model';
import { FeedService } from 'src/app/services/feed/feed.service';
import { UserService } from 'src/app/services/user/user.service';
import { MockNgbModalRef } from '../account/login/login.component.spec';

import { ListRssComponent } from './list-rss.component';

describe('ListRssComponent', () => {
  let component: ListRssComponent;
  let fixture: ComponentFixture<ListRssComponent>;
  let service: FeedService;
  let feeds: IFeed[];
  let httpTestingController: HttpTestingController;
  let routerMock = { navigate: jasmine.createSpy('navigate') };
  let ngbModal: NgbModal;
  let mockModalRef: MockNgbModalRef = new MockNgbModalRef();

  const toastrService = {
    success: (message?: string, title?: string) => { },
    error: (message?: string, title?: string) => { }
  };

  beforeAll(() => {
    window.onbeforeunload = () => 'github.com';
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListRssComponent],
      imports: [RouterTestingModule, HttpClientTestingModule, NgxDatatableModule],
      providers: [
        { provide: ToastrService, useValue: toastrService },
        NgbActiveModal,
        FeedService,
        { provide: Router, useValue: routerMock }
      ],

    })
      .compileComponents();
  });


  beforeEach(() => {
    fixture = TestBed.createComponent(ListRssComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(FeedService);
    ngbModal = TestBed.inject(NgbModal);
    feeds = [{
      "id": "1",
      "feedName": "GitHub",
      "feedUrl": "github.com",
      "feedPeriodicity": 1,
      "feedPeriodicityUnit": "hour"
    }] as IFeed[];
    httpTestingController = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(service).toBeTruthy();
  });

  it('should get feeds', () => {
    component.rows = feeds;
    component.loadingIndicator = false;
    spyOn(service, 'getFeeds').and.callFake(() => {
      return of(feeds);
    });
    component.getFeeds();
    expect(service.getFeeds).toHaveBeenCalledWith();
  });

  it('should delete feed', () => {
    let content: any;
    spyOn(ngbModal, 'open').and.returnValue(mockModalRef as any);
    component.onDelete(feeds[0], content);
    expect(ngbModal.open).toHaveBeenCalledWith(content);
  });

  it('should update', (done) => {
    component.onUpdate(feeds[0]);
    service.update(feeds[0].id, feeds[0]).subscribe(
      (data) => {
        expect(data).toBeTrue();
        done();
      })

    const request = httpTestingController.expectOne('http://localhost:8080/feed/1');
    request.event(new HttpResponse<boolean>({ body: true }));
  });

});
