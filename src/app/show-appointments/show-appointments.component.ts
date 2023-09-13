import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import { PatientAppointmentService } from '../common/services/PatientAppointments.service';

@Component({
  selector: 'app-show-appointments',
  templateUrl: './show-appointments.component.html',
  styleUrls: ['./show-appointments.component.scss']
})
export class ShowAppointmentsComponent implements OnInit {
  PID: string;
  public searchflds: any[] = [];
  public form: FormGroup;
  columnData = [];
  rowData = [];
  filterString= "";

  constructor(
    private patientService: PatientregistrationService,private appointmentService: PatientAppointmentService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.PID = params['PID'];
    });
    // this.getSearchField();
     this.showParticularPatientAppointment(this.PID);



    // this.columnData = [
    //   {
    //     "headername": "Sl. No."
    //   },
    //   {
    //     "headername": "Patient ID "
    //   },
    //   {
    //     "headername": "Patient Name"
    //   },
    //   {
    //     "headername": "Service"
    //   },
    //   {
    //     "headername": "Invoice No."
    //   },
    //   {
    //     "headername": "Total Amount"
    //   },
    // ]
    // this.rowData = [
    //   {
    //     "pid": "117072",
    //     "slno": 1,
    //     "pname": "Mihir",
    //     "service": " Occupational Therapy",
    //     "invoiceno": "",
    //     "totalamount": 900,
    //   },
    //   {
    //     "pid": "1170892",
    //     "slno": 2,
    //     "pname": "Asant",
    //     "service": " Pain Therapy",
    //     "invoiceno": 54367,
    //     "totalamount": 700,
    //   }
    // ]

  }
   // getSearchField() {
  //   this.patientService.searchCreditForm().subscribe(data => {
  //     this.searchflds.push(data['result']);
  //   });
  // }
  showParticularPatientAppointment(PID) {
    this.patientService.showParticularPatientAppointment(PID).subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = data['result'];
    });
  }


  DeleteRow(ID) {
    if(confirm("Are you sure to delete this?")) {
    this.appointmentService.DeletePatientAppointment(ID).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      this.showParticularPatientAppointment(this.PID);
    });
  }
  }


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
