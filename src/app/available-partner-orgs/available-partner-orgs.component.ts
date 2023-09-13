import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-available-partner-orgs',
  templateUrl: './available-partner-orgs.component.html',
  styleUrls: ['./available-partner-orgs.component.scss']
})
export class AvailablePartnerOrgsComponent implements OnInit {
  availabeOrg;
  PID;
  constructor(private patientservice:PatientService,private route:ActivatedRoute,private toast:NgToastService) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params=>{
      this.PID=params['PID']
    })
    this.getDetails()
  }
  getDetails() {
    
    this.patientservice.getPartnerOrgList().subscribe((response) => {
     this.availabeOrg = response['result'];
    });
  }
  submitdata(data){

let obj={}
obj['OrgId']=data.key
obj['PID']=this.PID
this.patientservice.AddPartnerOrgPatient(obj).subscribe((response) => {
  if (response.msg) {
    this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
  } else {
    this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
  }
 });
  }

}
