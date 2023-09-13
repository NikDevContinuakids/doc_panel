import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ApiService } from 'src/app/common/services/api.service';
import { NgToastService } from 'ng-angular-popup';
import { OrganisationService } from '../common/services/organisation.service';
import { ClinicService } from '../common/services/clinic.service';
import { DoctorService } from '../common/services/doctor.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-clinic',
  templateUrl: './clinic.component.html',
  styleUrls: ['./clinic.component.scss']
})
export class ClinicComponent implements OnInit {
  showData=true;
  clinicForm: FormGroup;
  submitted = true;
  orgData = [];
  countryData = [];
  stateData = [];
  cityData = [];
  orgId: number;
  countryId: number;
  stateId: number;
  cityId: number;
  columnData = [];
  rowData = [];
  public searchflds: any[] = [];
  showSpinner = false;
  constructor(private orgService: OrganisationService,
    private obj_DoctorService: DoctorService,
    private router: Router,
    private clinicService: ClinicService,
    private toast: NgToastService,) { }

  ngOnInit() {
    let routingDetails=this.router.url
    if(routingDetails=="/admin/admin-details"){
      this.showData=false
    }
    this.showSpinner = true;
    this.getClinicDtls();
    this.getSearchClinicForm();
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
    
    let pageUrl;
    pageUrl = this.router.url.split('/');
    pageUrl = pageUrl[2];
    let obj = {};
    obj['pageUrl'] = "clinic";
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

  getSearchClinicForm(){
    this.clinicService.getSearchClinicForm().subscribe(data => {
      console.log(data['result']);
      this.searchflds.push(data['result']);
    });
  }

  getClinicDtls() {
    this.clinicService.getClinicDtls().subscribe(data => {
      this.showSpinner = false;
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = data['result'];
    });
  }

  deleteClinic(clinicId: any){
    try {
      if(confirm("Are you sure to delete this?")) {
        this.clinicService.deleteClinic(clinicId).subscribe(response => {
          if(response.hasOwnProperty('msg')){
            this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
          } else if(response.hasOwnProperty('err')){
            this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
          }
          this.getClinicDtls();
        });
      }
    } catch(e){}
  }

  searchData(data) {
    this.clinicService.searchOrgDtl(data).subscribe(response => {
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = response['result'];
    });
  }
}
