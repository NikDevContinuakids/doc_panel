import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { UserRigthsService } from '../common/services/user-rights.service';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss'],
})
export class UserDetailsComponent implements OnInit {
  showData=true;
  searchflds: any[] = [];
  rowData = [];
  columnData = [];
  routeUrl;
  constructor(private userRigthsService: UserRigthsService,
    private obj_DoctorService: DoctorService,
    private router: Router, private toast: NgToastService,) {}

  ngOnInit(): void {
    
    let routingDetails=this.router.url
    if(routingDetails=="/admin/admin-details"){
      this.showData=false
    }else{
      this.showData=true

    }
    this.searchUserForm();
    this.getUserDetails();
    this.userRightsData();
  }

  rightsData;
  rightsDataView;
  rightsDataAdd;
  rightsDataDelete;
  rightsDataActive;
  rightsDataEdit;
  notRights;
  userRightsData() {
    let obj = {};
    obj['pageUrl'] ="user-details";
    this.obj_DoctorService.userRightsData(obj).subscribe((response) => {
      this.rightsData = response['result'];
      this.rightsDataView = response['result'][0]['Assign'];
      this.rightsDataAdd = response['result'][1]['Assign'];
      this.rightsDataEdit = response['result'][2]['Assign'];
      this.rightsDataDelete = response['result'][3]['Assign'];
      this.rightsDataActive = response['result'][4]['Assign'];

      if(this.rightsDataView==false && this.rightsDataAdd==false
        && this.rightsDataDelete==false && this.rightsDataActive==false && this.rightsDataEdit==false){
          this.notRights = 'You are not allowed to this page';
      }
    });
  }
  addRouting(){
    
    if(this.showData){
      this.router.navigate(['admin/admin-details/add-user'])

    }else{
      this.router.navigate(['admin/admin-details/add-user'])

    }
  }
  editRouting(id){
    
    if(this.showData){
      this.router.navigate(['/admin/admin-details/add-user'],{queryParams:{ ID: id }})

    }else{
      this.router.navigate(['/admin/admin-details/add-user'],{queryParams:{ ID: id }})

    }
  }

  getUserDetails() {
    this.userRigthsService.getUserDetails().subscribe((response) => {
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = response['result'];
      console.log(this.rowData);
    });
  }

  deleteUserDetails(id: number) {
    if (confirm('Are you sure to delete this?')) {

    this.userRigthsService.deleteUserDetails(id).subscribe((response) => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'].msg,duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      this.getUserDetails();
    });
  }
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
