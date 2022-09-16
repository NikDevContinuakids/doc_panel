import { Component, OnInit } from '@angular/core';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { UserRigthsService } from '../common/services/user-rights.service';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss'],
})
export class UserDetailsComponent implements OnInit {
  searchflds: any[] = [];
  rowData = [];
  columnData = [];
  constructor(private userRigthsService: UserRigthsService, private toast: NgToastService,) {}

  ngOnInit(): void {
    this.searchUserForm();
    this.getUserDetails();
  }

  getUserDetails() {
    this.userRigthsService.getUserDetails().subscribe((response) => {
      this.columnData = Object.keys(response['result'][0]);
      this.rowData = response['result'];
      console.log(this.rowData);
    });
  }

  deleteUserDetails(id: number) {
    this.userRigthsService.deleteUserDetails(id).subscribe((response) => {
      debugger;
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'].msg,duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      this.getUserDetails();
    });
  }

  changeUserStatus(id: number) {
    this.userRigthsService.changeUserStatus(id).subscribe((response) => {
      alert(response['msg']);
      this.getUserDetails();
    });
  }


  searchUserForm(){
    this.userRigthsService.searchUserForm().subscribe(response => {
      this.searchflds.push(response['result']);
    });
  }

  searchData(data) {
    this.userRigthsService.searchUserDtl(data).subscribe(response => {
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = response['result'];
    });
  }
}
