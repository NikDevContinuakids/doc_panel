// import { Component, OnInit } from '@angular/core';
// import { FormControl, FormGroup } from '@angular/forms';
// import { NgToastService } from 'ng-angular-popup';
// import { ApiService } from '../common/services/api.service';
// import { PatientregistrationService } from '../common/services/patient-registration.service';
// @Component({
//   selector: 'app-patient',
//   templateUrl: './patient.component.html',
//   styleUrls: ['./patient.component.scss']
// })
// export class PatientComponent implements OnInit {
//   public searchflds: any[] = [];
//   public form: FormGroup;
//   columnData = [];
//   rowData = [];
//   floorData = [];
//   // showSpinner = false;
//   constructor(
//     private patientService: PatientregistrationService,
//     private toast: NgToastService,
//   ) { }

//   ngOnInit() {
//     // this.showSpinner = true;
//     this.getSearchField();
//     this.getPatientDetails();
//   }

//   getPatientDetails() {
//     this.patientService.getPatient().subscribe(data => {
//       // this.showSpinner = false;
//       this.columnData = Object.keys(data['result'][0]);
//       this.columnData.splice(0, 1);
//       this.rowData = data['result'];
//     });
//   }

//   getSearchField() {
//     this.patientService.searchPatientForm().subscribe(data => {
//       this.searchflds.push(data['result']);
//     });
//   }

//   searchData(data) {
//     this.patientService.searchPatientDtl(data).subscribe(response => {
//       this.columnData = Object.keys(response['result'][0]);
//       this.columnData.splice(0, 1);
//       this.rowData = response['result'];
//     });
//   }

//   DeleteRow(ID) {
//     if(confirm("Are you sure to delete this?")) {
//     this.patientService.DeletePatient(ID).subscribe(response => {
//       if(response.hasOwnProperty('msg')){
//         this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
//       } else if(response.hasOwnProperty('err')){
//         this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
//       }
//       this.getPatientDetails();
//     });
//   }
//   }
//   getStringifyObject(ID, PID, mode) {
//     return JSON.stringify({'ID': ID, 'PID': ID, 'Mode': mode});
//   }

// }
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { PatientregistrationService } from '../common/services/patient-registration.service';
@Component({
  selector: 'app-patient',
  templateUrl: './patient.component.html',
  styleUrls: ['./patient.component.scss']
})
export class PatientComponent implements OnInit {
  showData=true;
  public searchflds: any[] = [];
  public form: FormGroup;
  columnData = [];
  rowData = [];
  floorData = [];
  showSpinner = false;
  filterString= "";

  constructor(private obj_DoctorService: DoctorService,
    private patientService: PatientregistrationService,private router: Router,
    private toast: NgToastService,private route: Router
  ) { }

  ngOnInit() {
    this.showSpinner = true;
    let routingDetails=this.router.url
    if(routingDetails=="/admin/admin-details"){
      this.showData=false
    }
    this.getSearchField();
    this.getPatientDetails();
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
    // let pageUrl;
    // pageUrl = this.router.url.split('/');
    // pageUrl = pageUrl[2];
    let obj = {};
    obj['pageUrl'] ="patient-details";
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
          this.showSpinner = false;
      }
    });
  }
copyText(val:string){
  
  let selBox = document.createElement('textarea');

  
  selBox.value = val;
  document.body.appendChild(selBox);
  selBox.select();
  document.execCommand('copy');
  document.body.removeChild(selBox);
}

  getPatientDetails() {
    this.rowData=[]
    this.patientService.getPatient().subscribe(data => {
      this.showSpinner = false;
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = data['result'];
    });
  }

  getSearchField() {
    this.patientService.searchPatientForm().subscribe(data => {
      this.searchflds.push(data['result']);
    });
  }

  searchData(data) {
    this.rowData=[]
    this.patientService.searchPatientDtl(data).subscribe(response => {
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = response['result'];
    });
  }

  DeleteRow(ID) {
    if(confirm("Are you sure to delete this?")) {
    this.patientService.DeletePatient(ID).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      this.getPatientDetails();
    });
  }
  }
  getStringifyObject(ID, PID, mode) {
    return JSON.stringify({'ID': ID, 'PID': ID, 'Mode': mode});
  }

  sendData(clickData,UHID,patientName){
    localStorage.setItem('clickDataEvent',JSON.stringify(clickData));
    localStorage.setItem('uhid',UHID)
    localStorage.setItem('patientName',patientName)

  }
  patientRouting(clickData,PID,index,UHID,patientName){
  
    localStorage.setItem('clickDataEvent',JSON.stringify(clickData));
    localStorage.setItem('uhid',UHID)
    localStorage.setItem('patientName',patientName)
    if(index==0){
      this.router.navigate(['/patient/show-patient-profile'],{queryParams:{PID:PID}})

    }
  }

}

