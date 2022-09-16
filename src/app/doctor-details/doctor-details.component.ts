import { Component, OnInit } from '@angular/core';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-doctor-details',
  templateUrl: './doctor-details.component.html',
  styleUrls: ['./doctor-details.component.scss']
})
export class DoctorDetailsComponent implements OnInit {
  submitted = true;
  orgData = [];
  orgId: number;

  countryData = [];
  countryId: number;

  stateData = [];
  stateId: number;

  cityData = [];
  cityId: number;

  columnData = [];
  rowData = [];
  public searchflds: any[] = [];

  constructor(private doctorService: DoctorService,
    private toast: NgToastService,) { }

  ngOnInit(): void {
    this.getDoctorDtls();
    this.getSearchDoctorForm();
  }

  getDoctorDtls() {
    this.doctorService.getDoctorDtls().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.rowData = data['result'];
    });
  }

  getSearchDoctorForm(){
    this.doctorService.getSearchDoctorForm().subscribe(data => {
      this.searchflds.push(data['result']);
    });
  }

  searchData(data) {
    this.doctorService.searchDoctorDtl(data).subscribe(response => {
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = response['result'];
    });
  }

  deleteDoctorDetails(doctorId){
    try {
      if(confirm("Are you sure to delete this?")) {
        this.doctorService.deleteDoctorDetails(doctorId).subscribe(response => {
          if(response.hasOwnProperty('msg')){
            this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
          } else if(response.hasOwnProperty('err')){
            this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
          }
          this.getDoctorDtls();
        });
      }
    } catch(e){}
  }
}
