import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-role-dashboard',
  templateUrl: './role-dashboard.component.html',
  styleUrls: ['./role-dashboard.component.scss'],
})
export class RoleDashboardComponent implements OnInit {
  public forms: any[] = [];
  RightsArr: any[];
  constructor(private histservice: historyService) {}

  ngOnInit() {
    this.getFormFields();
  }


  getFormFields() {
    this.histservice.getcards().subscribe((data) => {
      this.forms.push(data['result']);
    });
  }
}
