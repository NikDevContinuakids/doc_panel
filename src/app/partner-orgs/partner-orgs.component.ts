import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-partner-orgs',
  templateUrl: './partner-orgs.component.html',
  styleUrls: ['./partner-orgs.component.scss']
})
export class PartnerOrgsComponent implements OnInit {
  columnData :any[] = [];
  rowData :any[] = [];
  PID;
  filterString= "";

  constructor( private obj_DoctorService: DoctorService,private patientservice: PatientService,private route:ActivatedRoute,private toast:NgToastService) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.PID=params['PID']
    })
    this.userRightsData();
this.getTableFields()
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
    obj['pageUrl'] ="partner-organisation";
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
  getTableFields() {
    
    let obj={}
    obj['PID']=this.PID
    this.patientservice.getPartnerOrg(obj).subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = data['result'];
      
    });

  }
  deletePartnerOrgDetails(data){
    try {
      if(confirm("Are you sure to delete this?")) {
        this.patientservice.DeletePartnerOrg(data).subscribe(data => {
          if(data.hasOwnProperty('msg')){
            this.toast.success({detail:"Success",summary:data['msg'],duration:ApiService.PopupTimeout});
            this.getTableFields()
          } else if(data.hasOwnProperty('err')){
            this.toast.error({detail:"Error Message",summary:data['err'],duration:ApiService.PopupTimeout});
          }
         
        });
      }
    } catch(e){}
  }
  // columnData = [
  //   {
  //     "headername": "Organisation Name"
  //   },
  //   {
  //     "headername": "Organisation ID "
  //   }
  // ]
  // rowData = [
  //   {
  //     "name":"01/11/2022",
  //     "id":22,
  //   }
  // ]
}
