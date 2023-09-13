import {
  Component,
  ElementRef,
  OnInit,
  Renderer2,
  ViewChild,
} from '@angular/core';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
// import { TableUtil } from './tableUtil';
import * as XLSX from 'xlsx';
import { fieldBuildercomponent } from '../common/field-builder.component';
import { Location } from '@angular/common';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { historyService } from '../common/services/history.service';
import { PatientAppointmentService } from '../common/services/PatientAppointments.service';
import { filter } from 'rxjs/operators';
// import { jsPDF } from "jspdf";
@Component({
  selector: 'app-appointment',
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.scss']
})
export class AppointmentComponent implements OnInit {


 



// import html2canvas from 'html2canvas';

  @ViewChild('closebutton') closebutton;
  @ViewChild('closebutton2') closebutton2;
  @ViewChild('closebutton3') closebutton3;
  @ViewChild('content', { static: false }) content: ElementRef;
  submitButtonTitle: string;
  Id: string;
  ID: any;
  PID: any;
  checkVal = false;
  showSpinner = false;
  forms4: any;
  checkId;
  currentRoute: any;

  constructor(
    private obj_DoctorService: DoctorService,
    private patientAppointmentService: PatientAppointmentService,
    private router: Router,
    private histservice: historyService,
    private route: ActivatedRoute,
    private renderer: Renderer2,
    private location: Location,
    private toast: NgToastService
  ) {}
  title: string;
  formData = [];
  formData2 = [];
  forms2 = [];
  public searchflds: any[] = [];
  public forms: any[] = [];
  public showLoadBackBtn: boolean;
  ngOnInit(): void {
    this.showSpinner = true;
    this.submitButtonTitle = 'Generate';
    this.bindSearchForm();
    this.bindAllAppointment();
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
    pageUrl = pageUrl[1];
    let obj = {};
    obj['pageUrl'] = pageUrl;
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

  trackByFn(index: any) {
    return index;
  }
  sendData(clickData){
    localStorage.setItem('clickDataEvent',JSON.stringify(clickData));
  }

  bindAllAppointment() {
    this.formData = [];
    this.obj_DoctorService.getAllAppointment().subscribe((response) => {
      
      this.showSpinner = false;
      this.formData.push(response['result']);
      // var row = document.getElementById("myRow");
      // row.deleteCell(0);
      var row = document.querySelectorAll('.demo2');

      for (var y = 0; y < row.length; y++) {
        var rowIndex = row[y];
        // for(var x=0; x<rowIndex.cells.length;){

        // }
      }
      // xyz.deleteCell(0);
      //       const table = document.querySelector('table');
      // const rows = document.querySelectorAll('tr');
      // const rowsArray = Array.from(rows);

      // table.addEventListener('click', (event) => {
      //   const rowIndex = rowsArray.findIndex(row => row ==event.target);
      //   const columns = Array.from(rowsArray[rowIndex].querySelectorAll('td'));
      //   const columnIndex = columns.findIndex(column => column == event.target);
      //   console.log(rowIndex, columnIndex)
      // })

      // this.formData2.push(response['result'][0]['rowData']);
    });
  }

  bindSearchForm() {
    this.obj_DoctorService.getSearchAllAppointment().subscribe((response) => {
      this.searchflds.push(response['result']);
    });
  }

  searchData(data) {
    this.showSpinner = true;
    this.formData = [];
    this.obj_DoctorService
      .AddSearchAppointmentScene(data)
      .subscribe((response) => {
        this.formData.push(response['result']);
        this.showSpinner = false;
      });
  }

  // getFormField(){
  //   this.submitButtonTitle = 'Submit';
  //   this.forms = [];
  //   this.forms.push([
  //     {
  //       "type":"row",
  //       "label":"",
  //       "name":"",
  //       "className":"",
  //       "formControlName":"",
  //       "value":"",
  //       "align":"1h",
  //       "childControl":[
  //         {
  //           "type":"dropdown",
  //           "label":"Report Type*",
  //           "name":"report",
  //           "className":"col-sm-12",
  //           "formControlName":"report",
  //           "align":"1h",
  //           "options":[
  //             {label:'Collections Report', key : 1}
  //           ]
  //         }
  //       ]
  //     },
  //     {
  //       "type":"row",
  //       "label":"",
  //       "name":"",
  //       "className":"",
  //       "formControlName":"",
  //       "value":"",
  //       "align":"2h",
  //       "childControl":[
  //         {
  //           "type":"datetime-local",
  //           "label":"From",
  //           "name":"from",
  //           "className":"col-sm-6",
  //           "formControlName":"from",
  //           "align":"2h",
  //         },
  //         {
  //           "type":"datetime-local",
  //           "label":"To",
  //           "name":"to",
  //           "className":"col-sm-6",
  //           "formControlName":"to",
  //           "align":"2h",
  //         }
  //       ]
  //     }
  //   ]);
  // }

  // CusipTradeCss = '';
  // changeCusipTradeCss() {
  //   if (this.CusipTableForm.get('tradeType').value == 'B') {
  //     this.CusipTradeCss = 'w-100 form-select border-success bg-success bg-opacity-75 text-white';
  //   } else {
  //     this.CusipTradeCss = 'w-100 form-select border-danger bg-danger bg-opacity-75 text-white';
  //   }
  // }

  AppointmentDetails: any[];
  duration;
  arr: any[] = [];
  getAppointmentDetails(event, key) {
    if (event.hasOwnProperty(key)) {
      this.obj_DoctorService
        .getAllAppointmentDetail({ id: event[key] })
        .subscribe((response) => {
          this.AppointmentDetails = response['result'][0];
          this.PID = response['result'][0]['PID'];
          this.duration = this.AppointmentDetails['Duration'];
          // localStorage.setItem("durationTaken",JSON.stringify(duration));
          this.ID = this.AppointmentDetails['ID'];
          this.arr = Object.keys(this.AppointmentDetails).map((key) => ({
            type: key,
            value: this.AppointmentDetails[key],
          }));
        });
    }
  }

  cancelAppointment(Id: number) {
    this.obj_DoctorService.cancelAppointment(Id).subscribe((response) => {
      if (response.hasOwnProperty('msg')) {
        this.toast.success({
          detail: 'Success',
          summary: response['msg'],
          duration: ApiService.PopupTimeout,
        });
      } else if (response.hasOwnProperty('err')) {
        this.toast.error({
          detail: 'Error Message',
          summary: response['err'],
          duration: ApiService.PopupTimeout,
        });
      }
      this.closePoup();
      this.showSpinner = true;
      this.bindAllAppointment();
    });
  }

  // checkInAppointment(Id: number){
  //   this.obj_DoctorService.checkInAppointment(Id).subscribe(response => {
  //     if(response.hasOwnProperty('msg')){
  //       this.getCheckinData(this.PID);
  //       this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
  //     } else if(response.hasOwnProperty('err')){
  //       this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
  //     }
  //   });
  // }

  getCheckinDatase() {
    this.histservice.checkINAppointment(this.ID).subscribe((data) => {
      this.toast.success({
        detail: 'Success',
        summary: data['msg'],
        duration: ApiService.PopupTimeout,
      });
      this.closePoup3();
      this.showSpinner = true;
      this.bindAllAppointment();
    });
  }

  getCheckinData(IDs) {
    // this.checkId = IDs
    let patientID = this.ID;
    this.checkVal = false;
    this.histservice.getCheckInForm(this.PID).subscribe((data) => {
      if (!data['checked']) {
        this.checkVal = true;
        if (data.hasOwnProperty('result')) {
          this.forms2 = [];
          this.forms2.push(data['result']);
        } else if (data.hasOwnProperty('err')) {
        }
      }
      // else{
      //   this.checkVal = false;
      //   if(confirm("Has the patient arrived for treatment?")) {
      //       alert('Confirm');
      //   }
      // }
    });
  }

  // AddAppointment(){
  //   // this.forms4 = new FormData();
  //   // this.forms4.append(DoctorName)
  //   this.patientAppointmentService.getAppointmentFormGet().subscribe(response => {
  //     // this.id = id;
  //     this.submitButtonTitle = 'Submit';
  //     this.forms = [];
  //   this.forms.push(response['result']);
  //     // this.getField();
  //     // this.addButton.nativeElement.click();
  //   });
  // }

  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != '') {
      data['ID'] = this.PID;
      this.histservice.addCheckInForm(data).subscribe((response) => {
        if (response.hasOwnProperty('msg')) {
          this.toast.success({
            detail: 'Success',
            summary: response['msg'],
            duration: ApiService.PopupTimeout,
          });
          this.bindAllAppointment();
        } else if (response.hasOwnProperty('err')) {
          this.toast.error({
            detail: 'Error Message',
            summary: response['err'],
            duration: ApiService.PopupTimeout,
          });
        }
        this.closePoup3();
        // this.showSpinner = true;
        // this.bindAllAppointment();
        // this.getCheckinData(this.checkId)
      });
    } else {
      data['ID'] = this.PID;
      this.histservice.addCheckInForm(data).subscribe((response) => {
        if (response.hasOwnProperty('msg')) {
          this.toast.success({
            detail: 'Success',
            summary: response['msg'],
            duration: ApiService.PopupTimeout,
          });
          this.bindAllAppointment();
        } else if (response.hasOwnProperty('err')) {
          this.toast.error({
            detail: 'Error Message',
            summary: response['err'],
            duration: ApiService.PopupTimeout,
          });
        }
        this.closePoup3();
        // this.showSpinner = true;
        // this.bindAllAppointment();
        // this.getCheckinData(this.checkId)
      });
    }
  }
  SubmitData2(data) {
    if (this.ID != null && this.ID != undefined && this.ID != '') {
      // data["ID"] =this.ID;
      this.patientAppointmentService.submitData(data).subscribe((response) => {
        if (response.hasOwnProperty('msg')) {
          this.toast.success({
            detail: 'Success',
            summary: response['msg'],
            duration: ApiService.PopupTimeout,
          });
          // this.closePoup();
          // this.bindAllAppointment();
        } else if (response.hasOwnProperty('err')) {
          this.toast.error({
            detail: 'Error Message',
            summary: response['err'],
            duration: ApiService.PopupTimeout,
          });
        }
        this.closePoup2();
        this.showSpinner = true;
        this.bindAllAppointment();
      });
    } else {
      // data["ID"] = this.ID;
      this.patientAppointmentService.submitData(data).subscribe((response) => {
        if (response.hasOwnProperty('msg')) {
          this.toast.success({
            detail: 'Success',
            summary: response['msg'],
            duration: ApiService.PopupTimeout,
          });
          // this.closePoup();
          // this.bindAllAppointment();
        } else if (response.hasOwnProperty('err')) {
          this.toast.error({
            detail: 'Error Message',
            summary: response['err'],
            duration: ApiService.PopupTimeout,
          });
        }
        this.closePoup2();
        this.showSpinner = true;
        this.bindAllAppointment();
      });
    }
  }

  blankCellMethod(event) {
    
    let doctorName = event['DoctorName'];
    let time = event['Time'];
    localStorage.setItem('timeTaken', JSON.stringify(time));
    let obj = {
      doctorName: doctorName,
      time: time,
    };

    this.patientAppointmentService
      .blankCellAppointment(obj)
      .subscribe((response) => {
        this.submitButtonTitle = 'Submit';
        this.forms = [];
        this.forms.push(response['result']);
      });
  }

  checkOutAppointment(Id: number) {
    this.obj_DoctorService.checkOutAppointment(Id).subscribe((response) => {
      if (response.hasOwnProperty('msg')) {
        // this.router.navigate(['/patient/patient-invoice']);
        this.closePoup();
        this.showSpinner = true;
        this.bindAllAppointment();
        this.toast.success({
          detail: 'Success',
          summary: response['msg'],
          duration: ApiService.PopupTimeout,
        });
      } else if (response.hasOwnProperty('err')) {
        this.toast.error({
          detail: 'Error Message',
          summary: response['err'],
          duration: ApiService.PopupTimeout,
        });
        this.closePoup();
      }
    });
  }

  copyAppointment(Id: number) {
    this.obj_DoctorService.copyAppointment(Id).subscribe((response) => {
      if (response.hasOwnProperty('msg')) {
        this.toast.success({
          detail: 'Success',
          summary: response['msg'],
          duration: ApiService.PopupTimeout,
        });
      } else if (response.hasOwnProperty('err')) {
        this.toast.error({
          detail: 'Error Message',
          summary: response['err'],
          duration: ApiService.PopupTimeout,
        });
      }
      this.closePoup();
    });
  }

  countData(field, count) {
    count = 0;
    if (field.name != '') {
      count++;
      return count;
    }
  }

  doctorName;
  time;
  getData(data, key) {
    this.doctorName = data['DoctorName'];
    this.time = data['Time'];
    if (data.hasOwnProperty(key)) return data[key];
    else return '';
  }
  closePoup() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }

  closePoup2() {
    if (this.closebutton) {
      this.closebutton2.nativeElement.click();
    }
  }
  closePoup3() {
    if (this.closebutton) {
      this.closebutton3.nativeElement.click();
    }
  }

  goBack() {
    this.location.back();
  }

  CreateInvoiceFromApp(Id) {
    this.histservice.CreateInvoiceFromApp(Id).subscribe((response) => {
      let procedureVal = response.result[0]['MS_CategoryName'];
      localStorage.setItem('prodecureVal', JSON.stringify(procedureVal));
      let feesVal = response.result[0]['MSP_Fee'];
      localStorage.setItem('feesVal', JSON.stringify(feesVal));
      let pid = response.result[0]['M_Patient_MPID'];
      localStorage.setItem('pid', JSON.stringify(pid));
      let Aid = response.result[0]['MAID'];
      localStorage.setItem('Aid', JSON.stringify(Aid));
      this.router.navigate(['/doctor-appointment/patient-invoice']);
      this.closePoup();
      // this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
    });
  }

  exportTable() {
    // 
    // TableUtil.exportTableToExcel('downloadAppointment', 'Appointments');
    // let DATA: any = document.getElementById('htmlData');
    // html2canvas(DATA).then((canvas) => {
    //   let fileWidth = 208;
    //   let fileHeight = (canvas.height * fileWidth) / canvas.width;
    //   const FILEURI = canvas.toDataURL('image/png');
    //   let PDF = new jsPDF('p', 'mm', 'a4');
    //   let position = 0;
    //   PDF.addImage(FILEURI, 'PNG', 0, position, fileWidth, fileHeight);
    //   PDF.save('angular-demo.pdf');
    // });
  }
}

// import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
// import { NgToastService } from 'ng-angular-popup';
// import { ApiService } from '../common/services/api.service';
// import { DoctorService } from '../common/services/doctor.service';
// import { TableUtil } from "./tableUtil";
// import * as XLSX from "xlsx";
// import { fieldBuildercomponent } from '../common/field-builder.component';
// import { Location } from '@angular/common';
// import { ActivatedRoute, Router } from '@angular/router';
// import { historyService } from '../common/services/history.service';
// import { PatientAppointmentService } from '../common/services/PatientAppointments.service';
// // import { jsPDF } from "jspdf";
// // import html2canvas from 'html2canvas';
// @Component({
//   selector: 'app-doctor-appointment',
//   templateUrl: './doctor-appointment.component.html',
//   styleUrls: ['./doctor-appointment.component.scss']
// })
// export class DoctorAppointmentComponent implements OnInit {
//   @ViewChild('closebutton') closebutton;
//   @ViewChild('closebutton2') closebutton2;
//   @ViewChild('closebutton3') closebutton3;
//   @ViewChild('content', {static: false}) content: ElementRef;
//   submitButtonTitle: string;
//   Id: string;
//   ID: any;
//   PID: any;
//   checkVal = false;
//   showSpinner = false;
//   forms4: any;
//   constructor(private obj_DoctorService : DoctorService,private patientAppointmentService: PatientAppointmentService,
//     private router: Router,private histservice: historyService,private route: ActivatedRoute,
//     private location: Location,
//     private toast: NgToastService) { }
//     title: string;

//   formData = [];
//   formData2 = [];
//   forms2 = [];
//   public searchflds: any[] = [];
//     public forms: any[]=[];
//     public showLoadBackBtn:boolean;
//   ngOnInit(): void {
//     this.showSpinner = true;
//     this.submitButtonTitle = 'Generate';
//     this.bindSearchForm();
//     this.bindAllAppointment();
//   //  this.getFormField();
//   }

//   bindAllAppointment(){
//     this.formData = [];
//     this.obj_DoctorService.getAllAppointment().subscribe(response => {
//       this.showSpinner = false;
//       this.formData.push(response['result']);
//       // this.formData2.push(response['result'][0]['rowData']);
//     });
//   }

//   bindSearchForm(){
//     this.obj_DoctorService.getSearchAllAppointment().subscribe(response => {
//       this.searchflds.push(response['result']);
//     });
//   }

//   searchData(data) {
//     console.log(data);
//   }

//   getFormField(){
//     this.submitButtonTitle = 'Submit';
//     this.forms = [];
//     this.forms.push([
//       {
//         "type":"row",
//         "label":"",
//         "name":"",
//         "className":"",
//         "formControlName":"",
//         "value":"",
//         "align":"1h",
//         "childControl":[
//           {
//             "type":"dropdown",
//             "label":"Report Type*",
//             "name":"report",
//             "className":"col-sm-12",
//             "formControlName":"report",
//             "align":"1h",
//             "options":[
//               {label:'Collections Report', key : 1}
//             ]
//           }
//         ]
//       },
//       {
//         "type":"row",
//         "label":"",
//         "name":"",
//         "className":"",
//         "formControlName":"",
//         "value":"",
//         "align":"2h",
//         "childControl":[
//           {
//             "type":"datetime-local",
//             "label":"From",
//             "name":"from",
//             "className":"col-sm-6",
//             "formControlName":"from",
//             "align":"2h",
//           },
//           {
//             "type":"datetime-local",
//             "label":"To",
//             "name":"to",
//             "className":"col-sm-6",
//             "formControlName":"to",
//             "align":"2h",
//           }
//         ]
//       }
//     ]);
//   }

//   // CusipTradeCss = '';
//   // changeCusipTradeCss() {
//   //   if (this.CusipTableForm.get('tradeType').value == 'B') {
//   //     this.CusipTradeCss = 'w-100 form-select border-success bg-success bg-opacity-75 text-white';
//   //   } else {
//   //     this.CusipTradeCss = 'w-100 form-select border-danger bg-danger bg-opacity-75 text-white';
//   //   }
//   // }

//   AppointmentDetails: any[] ;
//   arr: any[]= [];
//   getAppointmentDetails(event, key) {
//     if(event.hasOwnProperty(key)) {
//       this.obj_DoctorService.getAllAppointmentDetail({id: event[key]}).subscribe(response => {
//         this.AppointmentDetails = response['result'][0];
//         this.PID = response['result'][0]['PID'];
//         let duration = this.AppointmentDetails['duration']
//         localStorage.setItem("durationTaken",JSON.stringify(duration));
//         this.ID = this.AppointmentDetails['ID']
//         this.arr = Object.keys(this.AppointmentDetails).map(key => ({type: key, value: this.AppointmentDetails[key]}));
//       });
//     }
//   }

//   cancelAppointment(Id: number){
//     this.obj_DoctorService.cancelAppointment(Id).subscribe(response => {
//       if(response.hasOwnProperty('msg')){
//         this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
//         this.closePoup();
//         this.bindAllAppointment();
//       } else if(response.hasOwnProperty('err')){
//         this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
//         this.closePoup();
//         this.bindAllAppointment();
//       }
//     });
//   }

//   checkInAppointment(Id: number){
//     this.obj_DoctorService.checkInAppointment(Id).subscribe(response => {
//       if(response.hasOwnProperty('msg')){
//         this.getCheckinData(this.PID);
//         this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
//       } else if(response.hasOwnProperty('err')){
//         this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
//       }
//     });
//   }

//   getCheckinDatase(){
//     
//     this.histservice.checkINAppointment(this.ID).subscribe(data => {
//       
//       this.toast.success({detail:"Success",summary:data['msg'],duration:ApiService.PopupTimeout});
//       this.closePoup3();
//     });
//   }

//   getCheckinData(IDs){
//     
//      let patientID = this.ID;
//      this.checkVal = false;

//     this.histservice.getCheckInForm(this.PID).subscribe(data => {
//       if(!data['checked']){
//         this.checkVal = true;
//       if (data.hasOwnProperty('result')) {
//         this.forms2 = [];
//         this.forms2.push(data['result']);
//       } else if (data.hasOwnProperty('err')) {
//     }
//     }
//     // else{
//     //   this.checkVal = false;
//     //   if(confirm("Has the patient arrived for treatment?")) {
//     //       alert('Confirm');
//     //   }
//     // }
//     });

//   }

//   // AddAppointment(){
//   //   
//   //   // this.forms4 = new FormData();
//   //   // this.forms4.append(DoctorName)
//   //   this.patientAppointmentService.getAppointmentFormGet().subscribe(response => {
//   //     // this.id = id;
//   //     this.submitButtonTitle = 'Submit';
//   //     this.forms = [];
//   //   this.forms.push(response['result']);
//   //     // this.getField();
//   //     // this.addButton.nativeElement.click();
//   //   });
//   // }

//   SubmitData(data) {
//     
//     if (this.ID != null && this.ID != undefined && this.ID != "") {
//       data["ID"] =this.PID;
//       this.histservice.addCheckInForm(data).subscribe(response => {
//         
//         if(response.hasOwnProperty('msg')){
//           this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
//           this.bindAllAppointment();
//         } else if(response.hasOwnProperty('err')){
//           this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
//         }
//       });
//     }
//     else{
//       data["ID"] = this.PID;
//       this.histservice.addCheckInForm(data).subscribe(response => {
//         

//         if(response.hasOwnProperty('msg')){
//           this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
//           this.bindAllAppointment();
//         } else if(response.hasOwnProperty('err')){
//           this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
//         }
//       });
//     }
//   }
//   SubmitData2(data) {
//     if (this.ID != null && this.ID != undefined && this.ID != "") {
//      // data["ID"] =this.ID;
//       this.patientAppointmentService.submitData(data).subscribe(response => {
//         if(response.hasOwnProperty('msg')){
//           this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
//           // this.closePoup();
//           // this.bindAllAppointment();
//         } else if(response.hasOwnProperty('err')){
//           this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
//         }
//          this.closePoup2();
//          this.showSpinner = true;
//           this.bindAllAppointment();
//       });
//     }
//     else{
//      // data["ID"] = this.ID;
//       this.patientAppointmentService.submitData(data).subscribe(response => {
//         if(response.hasOwnProperty('msg')){
//           this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
//           // this.closePoup();
//           // this.bindAllAppointment();
//         } else if(response.hasOwnProperty('err')){
//           this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
//         }
//         this.closePoup2();
//         this.showSpinner = true;
//         this.bindAllAppointment();
//       });
//     }
//   }

//   blankCellMethod(event){
//     let doctorName = event['DoctorName'];
//     let time = event['Time'];
// localStorage.setItem("timeTaken",JSON.stringify(time));
//     let obj = {
//       doctorName: doctorName,
//       time:time
//     };

//     this.patientAppointmentService.blankCellAppointment(obj).subscribe(response => {
//       this.submitButtonTitle = 'Submit';
//       this.forms = [];
//     this.forms.push(response['result']);
//     });
//   }

//   checkOutAppointment(Id: number){
//     this.obj_DoctorService.checkOutAppointment(Id).subscribe(response => {
//       if(response.hasOwnProperty('msg')){
//         this.router.navigate(['/patient/patient-invoice']);
//         this.closePoup();
//        // this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
//       } else if(response.hasOwnProperty('err')){
//         this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
//         this.closePoup();
//       }
//     });
//   }

//   copyAppointment(Id: number){
//     this.obj_DoctorService.copyAppointment(Id).subscribe(response => {
//       if(response.hasOwnProperty('msg')){
//         this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
//       } else if(response.hasOwnProperty('err')){
//         this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
//       }
//     });
//   }

//   countData(field,count){
//     count= 0
//     if(field.name!= ""){
//       count++;
//       return count;
//     }
//   }

//   doctorName;
//   time;
//   getData(data, key) {
//     this.doctorName = data['DoctorName'];
//     this.time = data['Time'];
//     if(data.hasOwnProperty(key))
//       return data[key]
//     else return ''
//   }
//   closePoup() {
//     if (this.closebutton) {
//       this.closebutton.nativeElement.click();
//     }
//   }

//   closePoup2() {
//     if (this.closebutton) {
//       this.closebutton2.nativeElement.click();
//     }
//   }
//   closePoup3() {
//     if (this.closebutton) {
//       this.closebutton3.nativeElement.click();
//     }
//   }

//   goBack(){
//     this.location.back();
//   }

//   CreateInvoiceFromApp(Id){
//     
//     this.histservice.CreateInvoiceFromApp(Id).subscribe(response=>{
//         let procedureVal = response.result[0]['MS_ServiceName'];
//         localStorage.setItem('prodecureVal',JSON.stringify(procedureVal));
//         let feesVal = response.result[0]['MSP_Fee']
//         localStorage.setItem('feesVal',JSON.stringify(feesVal))
//         this.router.navigate(['/patient/patient-invoice']);
//         this.closePoup();
//        // this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
//     });
//   }

//   exportTable() {
//     TableUtil.exportTableToExcel("downloadAppointment","Appointments");
//     // let DATA: any = document.getElementById('htmlData');
//     // html2canvas(DATA).then((canvas) => {
//     //   let fileWidth = 208;
//     //   let fileHeight = (canvas.height * fileWidth) / canvas.width;
//     //   const FILEURI = canvas.toDataURL('image/png');
//     //   let PDF = new jsPDF('p', 'mm', 'a4');
//     //   let position = 0;
//     //   PDF.addImage(FILEURI, 'PNG', 0, position, fileWidth, fileHeight);
//     //   PDF.save('angular-demo.pdf');
//     // });
//    }

// }

