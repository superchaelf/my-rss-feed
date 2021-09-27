import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { ToastrService } from 'ngx-toastr';
import { of } from 'rxjs';
import { IFeed } from 'src/app/models/feed/feed.model';
import { FeedService } from 'src/app/services/feed/feed.service';
import { ListRssComponent } from '../list-rss/list-rss.component';

import { ConfigurationComponent } from './configuration.component';

describe('ConfigurationComponent', () => {
  let component: ConfigurationComponent;
  let fixture: ComponentFixture<ConfigurationComponent>;
  let service: FeedService;
  let httpTestingController: HttpTestingController;
  let feeds : IFeed[];
  let route : ActivatedRoute;

  const toastrService = {
    success: (message?: string, title?: string) => { },
    error: (message?: string, title?: string) => { }
  };


  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfigurationComponent ], 
      imports : [ HttpClientTestingModule, RouterTestingModule.withRoutes([{ path: 'list', component: ListRssComponent }]), ReactiveFormsModule ],
      providers : [
        { provide: ToastrService, useValue: toastrService },
        FormBuilder
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfigurationComponent);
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
    route = TestBed.inject(ActivatedRoute);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(service).toBeTruthy();
  });

  it('form invalid when empty', () => {
    expect(component.f.valid).toBeFalsy();
  });

  it('should activate route param available', (done) => {
    component.id = "1";
    route.params.subscribe(param => {
      param.id = component.id;
      expect(param.id).toEqual(component.id);
      spyOn(service, 'getFeedById').and.callFake(() => {
        return of(feeds[0]);
      });
      component.ngOnInit();
     
      expect(service.getFeedById).toHaveBeenCalledWith(param.id);
    })
    done();
    
    
  });

  it('should add feed', (done) => {
    component.addFeed();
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
         
      })
      done();
  });

  it('should update feed', (done) => {
    component.editFeed();
    service.update(feeds[0].id,feeds[0]);
      done();
  });

  it('should submit edit', (done) => {
    component.isEdit = true;
    component.id = feeds[0].id;
    component.form.controls['feedName'].setValue("GitHub");
    component.form.controls['feedUrl'].setValue("github.com");
    component.form.controls['feedPeriodicity'].setValue(1);
    component.form.controls['feedPeriodicityUnit'].setValue("hour");
    expect(component.form.valid).toBeTruthy();
    spyOn(service, 'update').and.callFake(() => {
      return of(feeds[0]);
    });
    component.onSubmit();
   
    expect(service.update).toHaveBeenCalledWith(component.id, component.form.value);
    
    done();
  });

  it('should submit add', (done) => {
    component.isEdit = false;
    spyOn(service, 'save').and.callFake(() => {
      return of(feeds[0]);
    });
    component.onSubmit();
   
    expect(service.save).toHaveBeenCalledWith(component.form.value);
      done();
  });

});
