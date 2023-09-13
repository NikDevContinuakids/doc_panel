import {Component,ElementRef,OnInit,Renderer2,ViewChild,  
} from '@angular/core';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { TableUtil } from './tableUtil';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { historyService } from '../common/services/history.service';
import { PatientAppointmentService } from '../common/services/PatientAppointments.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { PatientregistrationService } from '../common/services/patient-registration.service';
// import { jsPDF } from "jspdf";
// import html2canvas from 'html2canvas';
@Component({
  selector: 'app-doctor-appointment',
  templateUrl: './doctor-appointment.component.html',
  styleUrls: ['./doctor-appointment.component.scss'],
})
export class DoctorAppointmentComponent implements OnInit {
  @ViewChild('closebutton') closebutton;
  @ViewChild('closebutton2') closebutton2;
  @ViewChild('closebutton3') closebutton3;
  @ViewChild('closebutton4') closebutton4;
  @ViewChild('closebutton5') closebutton5;
  @ViewChild('closebutton7') closebutton7;
  partnerOrg;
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
  form:FormGroup
  form3:FormGroup
  parentDetails: boolean=false;
  outSider: boolean;
  Package;
  constructor(
    private obj_DoctorService: DoctorService,
    private patientAppointmentService: PatientAppointmentService,
    private router: Router,
    private histservice: historyService,
    private patientService:PatientregistrationService,
    private location: Location,
    private fb:FormBuilder,
    private toast: NgToastService
  ) {
    this.form=this.fb.group({
        pname: new FormControl('',Validators.required),
        countryCode: new FormControl('+91',Validators.required),
        mobile: new FormControl('',[Validators.required, Validators.pattern("^[0-9]{10}$"),Validators.maxLength(10)]),
        passportNumber: new FormControl(''),
        referredBy: new FormControl(''),
        Guardian: new FormControl(''),
        Relation: new FormControl(''),
        otherRelation: new FormControl(''),
        check:new FormControl(false)

      });
      this.form3=this.fb.group({
        reason:new FormControl('',Validators.required)
      })
  }
  title: string;
  formData = [];
  formData2 = [];
  forms2 = [];
  public forms5: any[] = [];
  public forms6: any[] = [];

  public searchflds: any[] = [];
  public forms: any[] = [];
  public showLoadBackBtn: boolean;
  showDate;
  todayDate;
  userType;
  ngOnInit(): void {
    debugger;
    this.userType=localStorage.getItem('usertype')
    this.todayDate=new Date().toISOString().substring(0,10)
    this.showDate=this.searchDate?this.searchDate:this.todayDate
    this.showSpinner = true;
    this.submitButtonTitle = 'Generate';
    let date=localStorage.getItem('searchDate')

    this.bindSearchForm(date);
    this.userRightsData();
    
         
     
  }
  ngAfterViewInit(){
    debugger;
    let x=localStorage.getItem('scrollValueX')
    let y=localStorage.getItem('scrollValueY')
      if(!x){
        x='0'
      }
      if(!y){
        y='0'
      }
      this.scroll(x,y);
 

  }
  scroll(x,y){
    if(x){
      x=parseInt(x)
    }
    if(y){
      y=parseInt(y)
    }
    const element = document.getElementById("tableContainer");
    element.scrollTop = y;
    element.scrollLeft = x;
  }

  getReferredBy(){

    this.histservice.getPatientDdl().subscribe(data=>{
      this.forms6=(data['result']);

    });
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
  change(event){
    let checkbox=this.form.get('check').value;
    if(checkbox==true){
      this.parentDetails = true;
      this.form.controls['Guardian'].setValidators(Validators.required)
      this.form.controls['Guardian'].updateValueAndValidity();
      this.form.controls['Relation'].setValidators(Validators.required)
      this.form.controls['Relation'].updateValueAndValidity();

    }else{
      this.parentDetails = false;
      this.form.controls['Guardian'].clearValidators();
      this.form.controls['Guardian'].updateValueAndValidity();
      this.form.controls['Relation'].clearValidators();
      this.form.controls['Relation'].updateValueAndValidity();
    }
    }
    change2(event){
      let checkbox2=parseFloat(event.target.value);
      if(checkbox2!=+91){
        this.outSider = true;
        this.form.controls['passportNumber'].setValidators(Validators.required)
        this.form.controls['passportNumber'].updateValueAndValidity();

      }else{
        this.outSider = false;
        this.form.controls['passportNumber'].clearValidators();
        this.form.controls['passportNumber'].updateValueAndValidity();
      }
    }

 
  sendData(clickData){
        this.getReferredBy();
    localStorage.setItem('clickDataEvent',JSON.stringify(clickData));
    this.getReferredBy()
  }
  confirmSlot(id){

this.obj_DoctorService.confirmAppointment(this.ID).subscribe(response=>{
  if(response.hasOwnProperty('msg')){
    this.toast.success({
      detail: 'Success',
      summary: response['msg'],
      duration: ApiService.PopupTimeout,
    });
  }else{
    this.toast.error({
      detail: 'Error',
      summary: response['err'],
      duration: ApiService.PopupTimeout,
    });
  }
 
 
  this.closePoup();
  this.showSpinner = true;
  // this.bindAllAppointment();
  this.searchData2(this.searchDate);

})
  }

  bindAllAppointment() {
    
    this.formData = [];
    this.obj_DoctorService.getAllAppointment().subscribe((response) => {

      this.showSpinner = false;
      this.formData.push(response['result']);
      // var row = document.getElementById("myRow");
      // row.deleteCell(0);
      let x=localStorage.getItem('scrollValueX')
      let top=localStorage.getItem('scrollValueY')
      if(!x){
        x='0'
      }
      if(!top){
        top='0'
      }
        setTimeout(() => {
          this.scroll(x,top);
        },0);
      var row = document.querySelectorAll('.demo2');

      for (var y = 0; y < row.length; y++) {
        var rowIndex = row[y];
        // for(var x=0; x<rowIndex.cells.length;){

        // }
      }
     
    });
  }
  goToPartnerInvoice(data){
this.router.navigate(['/doctor-appointment/partner-org-invoice'],{queryParams:{AID:this.AID,partnerOrg:data.MPP_OrgId,OrgName:data.OrgName,PID:this.PID}})
  }
  partnerInvoice(){
   let obj={}

   obj['PID']=this.PID
    this.histservice.checkPartnerOrg(obj).subscribe(response=>{
      this.partnerOrg=response['result']
    })
    this.closePoup()
  }

  bindSearchForm(date) {

    this.obj_DoctorService.getSearchAllAppointment().subscribe((response) => {
      
      this.searchflds.push(response['result']);
      if(date){
        this.searchflds[0][1].value=date
      }
    });
    if(date){
      this.searchData2(date)
    }else{
      this.bindAllAppointment();

    }

  }

  searchData(data) {
    debugger;
    this.showSpinner = true;
    this.formData = [];
    this.searchDate = data['appointmentDate'];
    localStorage.setItem('searchDate',this.searchDate)
    this.obj_DoctorService
      .AddSearchAppointmentScene(data)
      .subscribe((response) => {
        this.formData.push(response['result']);
        this.showSpinner = false;
       
      });
      this.showDate=this.searchDate

  }

  searchDate;
  searchData2(data) {
    debugger;
    this.showSpinner = true;
    this.formData = [];
    let obj = {};
    obj ={
      appointmentDate:data
    }
    this.obj_DoctorService
      .AddSearchAppointmentScene(obj)
      .subscribe((response) => {
        this.formData.push(response['result']);
        this.showSpinner = false;
        let x=localStorage.getItem('scrollValueX')
        let y=localStorage.getItem('scrollValueY')
        if(!x){
          x='0'
        }
        if(!y){
          y='0'
        }
          setTimeout(() => {
            this.scroll(x,y);
          },0);
       
      });
      this.showDate=data
  }
  onTableScroll(){
    const element = document.getElementById("tableContainer");
    let y = element.scrollTop;
    let x = element.scrollLeft;
    ;
    localStorage.setItem('scrollValueY',JSON.stringify(y))
    localStorage.setItem('scrollValueX',JSON.stringify(x))
  }

  AppointmentDetails: any[];
  duration;
  arr: any[] = [];
  AID;
  invId;
  age
  getAppointmentDetails(event, key) {
    debugger;
    this.AID=event[key]
    if (event.hasOwnProperty(key)) {
      this.obj_DoctorService
        .getAllAppointmentDetail({ id: event[key] })
        .subscribe((response) => {
          this.AppointmentDetails = response['result'][0];
          this.PID = response['result'][0]['PID'];
          this.duration = this.AppointmentDetails['Duration'];
          let dob = this.AppointmentDetails['Age'];
         
          this.ID = this.AppointmentDetails['ID'];
          this.invId = this.AppointmentDetails['Invoiceno'];
          if(dob){
            const dateOfBirth = new Date(dob); // Convert the date of birth string to a Date object
            const today = new Date(); // Get the current date
            
            let year = today.getFullYear() - dateOfBirth.getFullYear(); 
            let monthDiff = today.getMonth() - dateOfBirth.getMonth();
            let dayDiff = today.getDate() - dateOfBirth.getDate();
            if (dayDiff < 0) {
              monthDiff--; // Decrement the month difference
              const daysInLastMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
              dayDiff += daysInLastMonth; // Add the days of the last month
          }
          
          if (monthDiff < 0) {
              year--; // Decrement the year
              monthDiff += 12; // Add 12 months to the negative month difference
          }
            this.age=year+'Y '+monthDiff +'M '+dayDiff+'D'
          }
          this.arr = Object.keys(this.AppointmentDetails).map((key) => ({
            type: key,
            value: this.AppointmentDetails[key],
          }));
        });
    }
  }
  viewInvoice(id){

this.closePoup();
this.router.navigate(['doctor-appointment/master-invoice'],{queryParams:{Id:id,invId:this.invId}})
  }
  viewPackage(id){

this.closePoup();
this.router.navigate(['patient/view-package'],{queryParams:{PackageId:id,invId:this.invId}})
  }
  cancelId;
  storeCancelId(Id: number){
this.cancelId=Id
  }
  cancelAppointment(data) {
    this.submitted3=true

    let obj={}
    obj['AID']=this.cancelId
    obj['reason']=data.reason
    if(this.form3.valid){
      this.obj_DoctorService.cancelAppointment(obj).subscribe((response) => {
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
        this.closePoup5();
        this.showSpinner = true;
        // this.bindAllAppointment();
        this.searchData2(this.searchDate);
      });
    }

  }

  getCheckinDatase() {
    this.histservice.checkINAppointment(this.ID).subscribe((data) => {
      this.toast.success({
        detail: 'Success',
        summary: data['msg'],
        duration: ApiService.PopupTimeout,
      });
      this.closePoup3();
      this.showSpinner = true;
      // this.bindAllAppointment();
      this.searchData2(this.searchDate);
    });
  }

  getCheckinData(IDs) {

    // this.checkId = IDs
    let AID = this.ID;
    this.checkVal = false;
    let obj={}
    obj['AID']= this.ID
    this.histservice.getCheckInForm(AID).subscribe((data) => {
      if (!data['checked']) {
        this.checkVal = true;
        if (data.hasOwnProperty('result')) {
          this.forms2 = [];
          this.forms2.push(data['result']);
        } else if (data.hasOwnProperty('err')) {
        }
      }else{
        this.checkVal = false;
      }
    
    });
  }
  copyText(val){
    
    let selBox = document.createElement('textarea');
     
     
    selBox.value = val;
    document.body.appendChild(selBox);
    selBox.focus();
    selBox.select();
    document.execCommand('copy');
    document.body.removeChild(selBox);
  }

  submitted;
  submitted3;
  formData3 = new FormData();

  onSubmitPatient(data){
    this.submitted = true;
    if(this.form.valid){
    let input={
     // 'Clinic':data.Clinic,
      'pname':data.pname,
      'countryCode':data.countryCode,
      'mobile':data.mobile,
      'passportNumber':data.passportNumber,
      'referredBy':data.referredBy,
      'Guardian':data.Guardian,
      'Relation':data.Relation,
      'otherRelation':data.otherRelation,
      'check':data.check,
       'PID':''
    }
    // input['PID']=this.PID
    this.formData3.append('data', JSON.stringify(input));
    this.patientService.AddPatient(input).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.closePoup4()
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
            } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      // this.router.navigateByUrl('/organisation');
    });
  }
  }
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
          this.showSpinner = true;
          // this.bindAllAppointment();
          this.searchData2(this.searchDate);
        } else if (response.hasOwnProperty('err')) {
          this.toast.error({
            detail: 'Error Message',
            summary: response['err'],
            duration: ApiService.PopupTimeout,
          });
        }
        this.closePoup3();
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
          this.showSpinner = true;
          // this.bindAllAppointment();
          this.searchData2(this.searchDate);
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
   
      // data["ID"] = this.ID;
      // data['doctor']=data.doctor[0].key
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
        this.closePoup7();

        this.showSpinner = true;
       // this.bindAllAppointment();
       this.searchData2(this.searchDate);
      });

  }
  SubmitEditData(data){
    data["ID"] =this.appointmentID;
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
      this.closePoup7();
      this.showSpinner = true;
     // this.bindAllAppointment();
     this.searchData2(this.searchDate);
    });
  }

  blankCellMethod(event) {

    let doctorName = event['DoctorName'];
    let time = event['Time'];
    let Date= event['Date']
    localStorage.setItem('timeTaken', JSON.stringify(time));
    let obj = {
      doctorName: doctorName,
      time: time,
      date:Date
    };
    this.forms = [];

    this.patientAppointmentService
      .blankCellAppointment(obj)
      .subscribe((response) => {

        this.submitButtonTitle = 'Submit';
       
        this.forms.push(response['result']);
      });
  }

  checkOutAppointment(Id: number) {
    this.obj_DoctorService.checkOutAppointment(Id).subscribe((response) => {
      if (response.hasOwnProperty('msg')) {
        // this.router.navigate(['/patient/patient-invoice']);
        this.closePoup();
        this.showSpinner = true;
        // this.bindAllAppointment();
        this.searchData2(this.searchDate);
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
  appointmentID;
  EditData(ID) {
    this.appointmentID=ID

    this.patientAppointmentService
      .getPatientAppointmentEditForm(ID)
      .subscribe((response) => {
        this.forms5=[]
        this.forms5.push(response['result']);
      });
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
  closePoup4() {
    if (this.closebutton) {
      this.closebutton4.nativeElement.click();
    }
  }
  closePoup5() {
    if (this.closebutton) {
      this.closebutton5.nativeElement.click();
    }
  }
  closePoup7() {
    if (this.closebutton) {
      this.closebutton7.nativeElement.click();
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
      this.router.navigate(['/doctor-appointment/patient-invoice'],{queryParams:{PID:this.PID}});
      this.closePoup();
      // this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
    });
  }

  exportTable() {
    //
    TableUtil.exportTableToExcel('downloadAppointment', 'Appointments');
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

