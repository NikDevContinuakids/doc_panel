import { Component, OnInit } from '@angular/core';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-doctor-all-appointments',
  templateUrl: './doctor-all-appointments.component.html',
  styleUrls: ['./doctor-all-appointments.component.scss']
})
export class DoctorAllAppointmentsComponent implements OnInit {
  patientData: any[] = [];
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

  constructor(
    private obj_patientService: PatientService) { }

  ngOnInit(): void {
    this.getAllAppointment();
  }

  getAllAppointment(){
    this.obj_patientService.getPatientAllHistory().subscribe(response => {
      this.patientData = response['result'];
    });
  }

  getStringifyObject(ID, PID, mode) {
    return JSON.stringify({'ID': ID, 'PID': PID, 'Mode': mode});
  }
}
