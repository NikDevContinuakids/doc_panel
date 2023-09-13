import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { historyService } from '../common/services/history.service';
import { PatientregistrationService } from '../common/services/patient-registration.service';

@Component({
  selector: 'app-show-package',
  templateUrl: './show-package.component.html',
  styleUrls: ['./show-package.component.scss']
})
export class ShowPackageComponent implements OnInit {
  PID: string;
  packageId;
  packageName;
  UsedSessions;
  TotalSessions;
  packageData: any[] = [];

  public searchflds: any[] = [];
  public form: FormGroup;
  columnData:any[] = [];
  rowData:any[] = [];
  filterString=""

  constructor(
    private patientService: PatientregistrationService,
    private route: ActivatedRoute,
    private toast: NgToastService,
    private histservice:historyService
  ) { }

  ngOnInit(): void {

    this.route.queryParams.subscribe(params => {
      this.PID = params['PID'];
    });
    this.getTableFields();
    // this.packageDetails()
  }
  getTableFields() {
    
    let obj={}
    obj['PID']=this.PID
    this.histservice.getpackagedetailedview(obj).subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = data['result'];

    });


  }
  // viewPackageDetail(packageId){
  //   this.packageId=packageId
  // }
  viewPackageDetail(packageId){

    let obj={}
    obj['packageId']=packageId
    this.histservice.getpackageAlldetailedview(obj).subscribe((response) => {
      this.packageData = response['result'][0].data;
      this.packageName=response['result'][0].PackageName
      this.UsedSessions=response['result'][0].UsedSessions
      this.TotalSessions=response['result'][0].TotalSessions


    });
  }
   // getSearchField() {
  //   this.patientService.searchCreditForm().subscribe(data => {
  //     this.searchflds.push(data['result']);
  //   });
  // }
  // getPatientCredit(PID) {
  //   this.patientService.getPatientCredit(PID).subscribe(data => {
  //     this.columnData = Object.keys(data['result'][0]);
  //     this.columnData.splice(0, 1);
  //     this.rowData = data['result'];
  //   });
  // }

   // searchData(data) {
  //   if (this.PID != null && this.PID != undefined && this.PID != "") {
  //     data["PID"] = this.PID;
  //   }
  //   this.patientService.searchCreditDtl(data).subscribe(response => {
  //     this.columnData = Object.keys(response['result'][0]);
  //     this.columnData.splice(0, 1);
  //     this.rowData = response['result'];
  //   });
  // }

  // DeleteRow(ID) {
  //   if (confirm("Are you sure to delete this?")) {
  //     this.patientService.DeletePatientCredit(ID).subscribe(response => {
  //       if(response.hasOwnProperty('msg')){
  //         this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
  //       } else if(response.hasOwnProperty('err')){
  //         this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
  //       }
  //       this.getPatientCredit(this.PID);
  //     });
  //   }
  // }

}
