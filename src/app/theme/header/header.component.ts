import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/common/services/api.service';
import { MenuService } from 'src/app/common/services/menu.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  notifications: any [] = [];
  constructor(private menuService: MenuService) { }

  ngOnInit() {
    ApiService.broadcastSubject.subscribe(data => {
      this.getAllBroadcasts();
    });

    this.getAllBroadcasts();
  }

  getAllBroadcasts(){
    this.menuService.getBroadcastNotify().subscribe(response => {
      this.notifications = response['result'];
    });
    // this.notifications = [
    //   {
    //     title: 'List group item heading',
    //     message: 'Some placeholder content in a paragraph.',
    //     time: 'now'
    //   },
    //   {
    //     title: 'Another title here',
    //     message: 'Some placeholder content in a paragraph that goes a little longer so it wraps to a new line.',
    //     time: '3d'
    //   },
    //   {
    //     title: 'Third heading',
    //     message: 'Some placeholder content in a paragraph.',
    //     time: '1w'
    //   },
    // ];
  }
}
