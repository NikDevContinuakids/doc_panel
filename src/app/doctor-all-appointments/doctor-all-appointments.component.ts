import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { historyService } from '../common/services/history.service';
import { PatientService } from '../common/services/patient.service';
import { PatientAppointmentService } from '../common/services/PatientAppointments.service';

@Component({
  selector: 'app-doctor-all-appointments',
  templateUrl: './doctor-all-appointments.component.html',
  styleUrls: ['./doctor-all-appointments.component.scss']
})
export class DoctorAllAppointmentsComponent implements OnInit {
  patientData: any[] = [];
 timeFrom;
 filterString= "";
 //  [
  //   {
  //     patientId: 1,
  //     patientName: 'Parth Narula',
  //     reasonForVisit: 'Follow-up Consult',
  //     status: 'Complete',
  //     doctorName: 'Dr. Himani Narula',
  //     doctorId: 1,
  //     consultId: 434756,
  //     visitTimeFrom: '10:30 AM',
  //     visitTimeTo: '11:00 AM',
  //     imgSrc:"assets/styles/images/user-icon.png"
  //   },
  //   {
  //     patientId: 2,
  //     patientName: 'Himinish Verma',
  //     reasonForVisit: 'Consultation',
  //     status: 'Complete',
  //     doctorName: 'Dr. Himani Narula',
  //     doctorId: 1,
  //     consultId: 434759,
  //     visitTimeFrom: '11:00 AM',
  //     visitTimeTo: '11:30 AM',
  //     imgSrc:"assets/styles/images/user-icon.png"
  //   },
  //   {
  //     patientId: 3,
  //     patientName: 'Yakshit Verma',
  //     reasonForVisit: 'Follow-up Consult',
  //     status: 'Complete',
  //     doctorName: 'Dr. Himani Narula',
  //     doctorId: 1,
  //     consultId: 434760,
  //     visitTimeFrom: '11:30 AM',
  //     visitTimeTo: '12:00 PM',
  //     imgSrc:"assets/styles/images/user-icon.png"
  //   },
  //   {
  //     patientId: 4,
  //     patientName: 'Prisha Sharma',
  //     reasonForVisit: 'Consultation',
  //     status: 'Complete',
  //     doctorName: 'Dr. Himani Narula',
  //     doctorId: 1,
  //     consultId: 434764,
  //     visitTimeFrom: '12:00 PM',
  //     visitTimeTo: '12:30 PM',
  //     imgSrc:"assets/styles/images/user-icon.png"
  //   },
  //   {
  //     patientId: 5,
  //     patientName: 'Ahaan',
  //     reasonForVisit: 'Consultation',
  //     status: 'Complete',
  //     doctorName: 'Dr. Himani Narula',
  //     doctorId: 1,
  //     consultId: 435317,
  //     visitTimeFrom: '01:00 PM',
  //     visitTimeTo: '01:30 PM',
  //     imgSrc:"assets/styles/images/user-icon.png"
  //   },
  //   {
  //     patientId: 6,
  //     patientName: 'Shivansh Yadav',
  //     reasonForVisit: 'Consultation',
  //     status: 'Complete',
  //     doctorName: 'Dr. Himani Narula',
  //     doctorId: 1,
  //     consultId: 435319,
  //     visitTimeFrom: '01:30 PM',
  //     visitTimeTo: '02:00 PM',
  //     imgSrc:"assets/styles/images/user-icon.png"
  //   }
  // ];
  // showSpinner=false;
  getDuration: any;
  ID: any;
  PID: any;
  MODE: string;
  mainData: any;
 public form:FormGroup;
  doctorId: any;
  patientId: any;


  constructor(
    private fb:FormBuilder,private obj_DoctorService: DoctorService,
    private router: Router,
    private appointmentService: PatientAppointmentService,
    private toast: NgToastService,
    private obj_patientService: PatientService,private histservice: historyService) {
      this.form=this.fb.group({
        doctorName : new FormControl(''),
        date : new FormControl((new Date).toISOString().substring(0,10)),
        online : new FormControl(''),
        Offline : new FormControl(''),
      })
     }
     userType;
  ngOnInit(): void {
    // this.showSpinner=true;
    this.getAllAppointment();
    this.getData();
    this.userRightsData();
    localStorage.removeItem('dashboardId')
    localStorage.removeItem('patientProfileId')
    localStorage.removeItem('patientProfileKey')
    this.userType=localStorage.getItem('usertype')
    // this.timeFrom = JSON.parse(localStorage.getItem('timeTaken'));
    // this.getDuration = JSON.parse(localStorage.getItem('durationTaken'));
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
      }
    });
  }

  onlineAppointment(event){
    let online=event.target.checked;

      let name=this.form.get('doctorName').value;
      let date =this.form.get('date').value;
      let offlineData=this.form.get('Offline').value == null ? "":this.form.get('Offline').value;
      let onlineData=this.form.get('online').value;
      let obj = {};
      obj['doctorName'] = name;
      obj['date'] = date;
      obj['onlineData'] = onlineData;
      obj['offlineData'] = offlineData;

      this.obj_patientService.getPatientSearchHistory(obj).subscribe(response => {
        this.patientData = [];
        this.patientData = response['result'];
      });


  }
  offlineAppointment(event){
    let offline=event.target.checked;

      let name=this.form.get('doctorName').value;
      let date =this.form.get('date').value;
      let onlineData=this.form.get('online').value == null ? "": this.form.get('online').value;
      let offlineData=this.form.get('Offline').value;
      let obj = {};
      obj['doctorName'] = name;
      obj['date'] = date;
      obj['onlineData'] = onlineData;
      obj['offlineData'] = offlineData;

      this.obj_patientService.getPatientSearchHistory(obj).subscribe(response => {
        this.patientData = [];
        this.patientData = response['result'];
      });


  }
  goBack(){
    this.router.navigate(['/dashboard'])
  }

  setDate(e){
    let name=this.form.get('doctorName').value
    let date =  e.target.value;
    let onlineData=this.form.get('online').value == null ? "": this.form.get('online').value;
    let offlineData=this.form.get('Offline').value == null ? "":this.form.get('Offline').value;

    let obj = {};
    obj['doctorName'] = name;
    obj['date'] = date;
    obj['onlineData'] = onlineData;
    obj['offlineData'] = offlineData;

    this.obj_patientService.getPatientSearchHistory(obj).subscribe(response => {
      this.patientData = [];
      this.patientData = response['result'];
    });

    }
    setName(e){
      let date=this.form.get('date').value
      let name =  e.target.value;
      let onlineData=this.form.get('online').value == null ? "": this.form.get('online').value;
      let offlineData=this.form.get('Offline').value == null ? "":this.form.get('Offline').value;
      let obj = {};
      obj['doctorName'] = name;
      obj['date'] = date;
      obj['onlineData'] = onlineData;
      obj['offlineData'] = offlineData;

      this.obj_patientService.getPatientSearchHistory(obj).subscribe(response => {
        this.patientData = [];
        this.patientData = response['result'];
      });

      }


  getAllAppointment(){
    
    this.obj_patientService.getPatientAllHistory().subscribe(response => {
      // this.showSpinner=false;;
      this.patientData = response['result'];
      this.doctorId=response['result'].doctorId
      this.patientId=response['result'].patientId
    });
  }

  getData(){
    this.histservice.getAppointDdl().subscribe(response=>{
      this.mainData = response['result'][0]['getDoctors'];
    });
  }


  DeleteRow(ID) {
    if(confirm("Are you sure to delete this?")) {
    this.appointmentService.DeletePatientAppointment(ID).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        // this.showSpinner=true;
        this.getAllAppointment();
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      // this.getPatientDetails();
    });
  }
  }

  getStringifyObject(ID, PID, mode) {
    this.ID=ID,
    this.PID=PID,
    this.MODE='add'
    return JSON.stringify({'ID': ID, 'PID': PID, 'Mode': mode});
  }

  showIds(id,patientnameForDoctor){
    let data = id;
    localStorage.setItem('doctorIDs',JSON.stringify(data));
    localStorage.setItem('patientnameForDoctor',patientnameForDoctor);
  }

}
