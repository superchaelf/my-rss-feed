import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { NgbCollapse, NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap';
import { FooterComponent } from 'src/app/components/base-app/footer/footer.component';
import { HeaderComponent } from 'src/app/components/base-app/header/header.component';
import { MenuComponent } from 'src/app/components/base-app/menu/menu.component';

import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HomeComponent, HeaderComponent, MenuComponent, FooterComponent ],
      imports : [ RouterTestingModule, NgbCollapseModule, HttpClientTestingModule ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should getSideBardEvent', () => {
    expect(component.isSideBarCollapsed).toEqual(true);
    component.getSideBardEvent(component.isSideBarCollapsed);
  });
});
