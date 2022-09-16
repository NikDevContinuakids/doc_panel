import { Component, OnInit } from '@angular/core';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-doctor-appointment',
  templateUrl: './doctor-appointment.component.html',
  styleUrls: ['./doctor-appointment.component.scss']
})
export class DoctorAppointmentComponent implements OnInit {
  constructor(private obj_DoctorService : DoctorService,) { }

  formData = [];
  public searchflds: any[] = [];

  ngOnInit(): void {
    this.bindSearchForm();
    this.bindAllAppointment();
  }

  bindAllAppointment(){
    this.obj_DoctorService.getAllAppointment().subscribe(response => {
      this.formData.push(response['result']);
    });
  }

  bindSearchForm(){
    this.obj_DoctorService.getSearchAllAppointment().subscribe(response => {
      this.searchflds.push(response['result']);
    });
  }

  searchData(data) {
    console.log(data);
  }

  AppointmentDetails: any;
  getAppointmentDetails(event, key) {
    if(event.hasOwnProperty(key)) {
      this.obj_DoctorService.getAllAppointmentDetail({id: event[key]}).subscribe(response => {
        this.AppointmentDetails = response['result'][0];
      })
    }
  }

  getData(data, key) {
    if(data.hasOwnProperty(key))
      return data[key]
    else return ''
  }
}
