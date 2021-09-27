import { Component, Input, OnInit } from '@angular/core';
import { UserService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit {

  @Input() isSideBarCollapsed : boolean = false;
  isAdmin : boolean = false;

  constructor(private userService : UserService) { }

  ngOnInit(): void {
    this.isAdmin = this.userService.isUserAdmin();
  }

}
