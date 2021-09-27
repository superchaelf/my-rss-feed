import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { NgbModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { of } from 'rxjs';
import { IUser, User } from 'src/app/models/user/user.model';
import { UserService } from 'src/app/services/user/user.service';
import { RegisterComponent } from '../register/register.component';

import { LoginComponent } from './login.component';

// Mock class for NgbModalRef
export class MockNgbModalRef {
  componentInstance = {
    prompt: undefined,
    title: undefined
  };
  result: Promise<any> = new Promise((resolve, reject) => resolve(true));
}

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let service: UserService;
  let ngbModal: NgbModal;
  let mockModalRef: MockNgbModalRef = new MockNgbModalRef();
  let router: Router;

  const toastrService = {
    success: (message?: string, title?: string) => { },
    error: (message?: string, title?: string) => { }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoginComponent],
      imports: [RouterTestingModule.withRoutes([]), HttpClientTestingModule, ReactiveFormsModule, NgbModule],
      providers: [FormBuilder, { provide: ToastrService, useValue: toastrService }]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(UserService);
    ngbModal = TestBed.inject(NgbModal);
    router = TestBed.inject(Router);
    fixture.detectChanges();
    spyOn(router, 'navigate');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(service).toBeTruthy();
  });

  it('form invalid when empty', () => {
    expect(component.form.valid).toBeFalsy();
  });

  it('username field validity', () => {
    let errors: any = {};
    let username = component.loginForm.controls['username'];
    expect(username.valid).toBeFalsy();

    // username field is required
    errors = username.errors || {};
    expect(errors['required']).toBeTruthy();

    // Set userName to something correct
    username.setValue("test");
    errors = username.errors || {};
    expect(errors['required']).toBeFalsy();
  });

  it('password field validity', () => {
    let errors: any = {};
    let userPassword = component.loginForm.controls['password'];

    // password field is required
    errors = userPassword.errors || {};
    expect(errors['required']).toBeTruthy();

    // Set password to something correct
    userPassword.setValue("123456789");
    errors = userPassword.errors || {};
    expect(errors['required']).toBeFalsy();
  });

  it('submitting a form emits a user', () => {
    expect(component.loginForm.valid).toBeFalsy();
    component.loginForm.controls['username'].setValue("test");
    component.loginForm.controls['password'].setValue("123456789");
    expect(component.loginForm.valid).toBeTruthy();

    let user: User = new User("1", "test", "123456789", "test@test", "ROLE_USER");
    spyOn(service, 'login').and.callFake(() => {
      return of(user);
    });
    component.onSubmit();
   
    expect(service.login).toHaveBeenCalledWith(component.loginForm.getRawValue().username, component.loginForm.getRawValue().password);

    expect(user.username).toBe("test");
    expect(user.password).toBe("123456789");
  });

  it('submitting an unvalid form', () => {
    expect(component.loginForm.valid).toBeFalsy();

    service.login(component.loginForm.getRawValue().username, component.loginForm.getRawValue().password);

    component.onSubmit();
  });

  it('should open modal', () => {
    spyOn(ngbModal, 'open').and.returnValue(mockModalRef as any);
    component.open();
    expect(ngbModal.open).toHaveBeenCalledWith(RegisterComponent);
  });

});
