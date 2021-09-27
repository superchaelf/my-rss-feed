import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { IUser } from 'src/app/models/user/user.model';
import { UserService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  @Output() isSideBarCollapsedEvent : EventEmitter<boolean> = new EventEmitter<boolean>();

  isNavbarCollapsed: boolean = true;
  isSideBarCollapsed : boolean = true;
  user! : IUser;
  
  constructor(private userService : UserService) { }

  ngOnInit(): void {
    this.user = this.userService.userValue;
  }

  collapseSidebar(){
    this.isSideBarCollapsed = !this.isSideBarCollapsed;
    this.isSideBarCollapsedEvent.emit(this.isSideBarCollapsed);
  }

  signOut() {
    this.userService.logout();
  }

}
