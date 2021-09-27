import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { LoginComponent } from 'src/app/components/account/login/login.component';
import { IUser } from 'src/app/models/user/user.model';

import { UserService } from './user.service';

describe('UserService', () => {
  let service: UserService;
  let user: IUser;
  let routerSpy = { navigate: jasmine.createSpy('navigate') };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule.withRoutes([{ path: 'account/login', component: LoginComponent }]), HttpClientTestingModule],
      providers: [
        { provide: Router, useValue: routerSpy }
      ]
    });
    service = TestBed.inject(UserService);
    user = {
      "id": "1",
      "username": "test",
      "password": "123456789",
      "userEmail": "test@test",
      "roles": "ROLE_USER"
    } as IUser;

  });

  let httpTestingController: HttpTestingController;
  beforeEach(() => httpTestingController = TestBed.get(HttpTestingController));

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login', (done) => {
    service.login("test", "123456789").subscribe((result: IUser) => {
      expect(result).toBeTruthy();
      done();

    })
    const request = httpTestingController.expectOne('http://localhost:8080/login');
    request.event(new HttpResponse<boolean>({ body: true }));
  });

  it('should logout', () => {
    service.logout();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/account/login']);
  });

  it('should register', (done) => {
    service.register(user).subscribe(result => {
      expect(result).toBeTruthy();
      done();
    });
    const request = httpTestingController.expectOne('http://localhost:8080/user');
    request.event(new HttpResponse<boolean>({ body: true }));
  });

});
