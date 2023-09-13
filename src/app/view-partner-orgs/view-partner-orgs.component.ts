import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-view-partner-orgs',
  templateUrl: './view-partner-orgs.component.html',
  styleUrls: ['./view-partner-orgs.component.scss']
})
export class ViewPartnerOrgsComponent implements OnInit {
  PID;
  columnData :any[] = [];
  rowData :any[] = [];
  filterString= "";

  constructor(private route:ActivatedRoute,private patientservice:PatientService,private toast:NgToastService) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params=>{
      this.PID=params['PID']
    })
    this.getTableFields()
  }
  getTableFields() {
    
    let obj={}
    obj['PID']=this.PID
    this.patientservice.getPatientPartnerOrg(obj).subscribe(data => {
    // this.patientservice.getPatientPartnerOrg(obj).subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = data['result'];
      
    });

  }
  deletePartnerOrgDetails(Id){
    
   let obj={}
   obj['Id']=Id
    this.patientservice.DeletePatientPartnerOrg(obj).subscribe(response=>{
      if (response.msg) {
        this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        this.getTableFields()
      } else {
        this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
      }
    })
  }


}
