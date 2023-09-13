import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-role-dashboard',
  templateUrl: './role-dashboard.component.html',
  styleUrls: ['./role-dashboard.component.scss'],
})
export class RoleDashboardComponent implements OnInit {
  public forms: any[] = [];
  RightsArr: any[];
  showSpinner = false;
  constructor(private histservice: historyService, private router: Router,) {}

  ngOnInit() {
    let tokn = localStorage.getItem('AuthToken');
    if(tokn==null){
      this.router.navigate(['/']);
    }
    else{
    //  this.showSpinner = true;
      this.getFormFields();
      localStorage.removeItem('adminId')
      localStorage.removeItem('dashboardId')
      localStorage.removeItem('searchDate')
      localStorage.removeItem('scrollValueX')
      localStorage.removeItem('scrollValueY')
    }
  }

  async getFormFields() {
    this.showSpinner = true;
    await this.histservice.getcards().subscribe((data) => {
      this.forms.push(data['result']);
      this.showSpinner = false;
    });
  }
}
