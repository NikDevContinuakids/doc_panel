import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-doctor-details',
  templateUrl: './doctor-details.component.html',
  styleUrls: ['./doctor-details.component.scss']
})
export class DoctorDetailsComponent implements OnInit {
  showData=true;
  submitted = true;
  orgData = [];
  orgId: number;

  countryData = [];
  countryId: number;

  stateData = [];
  stateId: number;

  cityData = [];
  cityId: number;
  showSpinner = false;
  columnData = [];
  rowData = [];
  public searchflds: any[] = [];

  constructor(private doctorService: DoctorService,
    private router: Router,
    private toast: NgToastService,) { }

  ngOnInit(): void {
    this.showSpinner = true;
    let routingDetails=this.router.url
    if(routingDetails=="/admin/admin-details"){
      this.showData=false
    }
    this.getDoctorDtls();
    this.getSearchDoctorForm();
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
    obj['pageUrl'] = "doctor-details";
    this.doctorService.userRightsData(obj).subscribe((response) => {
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

  getDoctorDtls() {
    this.doctorService.getDoctorDtls().subscribe(data => {
      this.showSpinner = false;
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = data['result'];
    });
  }

  getSearchDoctorForm(){
    this.doctorService.getSearchDoctorForm().subscribe(data => {
      this.searchflds.push(data['result']);
    });
  }

  searchData(data) {
    this.doctorService.searchDoctorDtl(data).subscribe(response => {
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = response['result'];
    });
  }

  deleteDoctorDetails(doctorId){
    try {
      if(confirm("Are you sure to delete this?")) {
        this.doctorService.deleteDoctorDetails(doctorId).subscribe(response => {
          if(response.hasOwnProperty('msg')){
            this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
          } else if(response.hasOwnProperty('err')){
            this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
          }
          this.getDoctorDtls();
        });
      }
    } catch(e){}
  }
}
