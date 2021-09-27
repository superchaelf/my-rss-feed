import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { of } from 'rxjs';
import { User } from 'src/app/models/user/user.model';
import { UserService } from 'src/app/services/user/user.service';
import { MockNgbModalRef } from '../login/login.component.spec';

import { RegisterComponent } from './register.component';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let service: UserService;
  let ngbModal: NgbActiveModal;
  let mockModalRef: MockNgbModalRef = new MockNgbModalRef();

  const toastrService = {
    success: (message?: string, title?: string) => { },
    error: (message?: string, title?: string) => { }
  };


  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RegisterComponent],
      imports: [RouterTestingModule, HttpClientTestingModule, ReactiveFormsModule],
      providers: [NgbActiveModal, FormBuilder, { provide: ToastrService, useValue: toastrService }]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(UserService);
    ngbModal = TestBed.inject(NgbActiveModal);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(service).toBeTruthy();
  });

  it('form invalid when empty', () => {
    expect(component.f.valid).toBeFalsy();
  });


  it('submitting a form emits a new user', () => {
    component.form.controls['username'].setValue("test");
    component.form.controls['userEmail'].setValue("test@test.com");
    component.form.controls['password'].setValue("123456789");
    component.form.controls['roles'].setValue(["user"]);
    expect(component.form.valid).toBeTruthy();

    let user: User = new User("1", "test", "123456789", "test@test.com", "user");
    spyOn(service, 'register').and.callFake(() => {
      return of(user);
    });
    component.onSubmit();
    expect(service.register).toHaveBeenCalledWith(component.form.value);
  });

  it('submitting a invalid form', () => {
    expect(component.form.valid).toBeFalsy();

    spyOn(service, 'register').and.callFake(() => {
      return of();
    });
    component.onSubmit();
    expect(service.register).not.toHaveBeenCalledWith(component.form.value);
  });

  it('should close modal', () => {
    spyOn(ngbModal, 'close').and.returnValue(mockModalRef as any);
    component.activeModal.close('Close click');
    expect(ngbModal.close).toHaveBeenCalledWith('Close click');
  });

});
