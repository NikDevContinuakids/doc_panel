import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { OrganisationService } from '../../common/services/organisation.service';
import { ClinicService } from '../../common/services/clinic.service';

@Component({
  selector: 'app-room',
  templateUrl: './room.component.html',
  styleUrls: ['./room.component.scss']
})
export class RoomComponent implements OnInit {
  clinicForm: FormGroup;
  submitted = true;
  orgData = [];
  countryData = [];
  stateData = [];
  cityData = [];
  orgId: number;
  countryId: number;
  stateId: number;
  cityId: number;
  columnData = [];
  rowData = [];
  public searchflds: any[] = [];

  constructor(private orgService: OrganisationService,
    private clinicService: ClinicService) { }

  ngOnInit() {
    // this.getClinicDtls();
    this.getSearchClinicForm();
  }

  getSearchClinicForm(){
    this.clinicService.getSearchClinicForm().subscribe(data => {
      console.log(data['result']);
      this.searchflds.push(data['result']);
    });
  }

  // getClinicDtls() {
  //   this.clinicService.getClinicDtls().subscribe(data => {
  //     this.columnData = Object.keys(data['result'][0]);
  //     this.rowData = data['result'];
  //   });
  // }

  // deleteClinic(clinicId: any){
  //   try {
  //     if(confirm("Are you sure to delete this?")) {
  //       this.clinicService.deleteClinic(clinicId).subscribe(data => {
  //         alert(data['msg']);
  //         this.getClinicDtls();
  //       });
  //     }
  //   } catch(e){}
  // }

  // searchData(data) {
  //   this.clinicService.searchOrgDtl(data).subscribe(response => {
  //     this.columnData = Object.keys(response['result'][0]);
  //     this.columnData.splice(0, 1);
  //     this.rowData = response['result'];
  //   });
  // }
}
