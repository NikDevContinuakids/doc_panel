import { Component, OnInit } from '@angular/core';
import { ClinicService } from '../common/services/clinic.service';
import { OrganisationService } from '../common/services/organisation.service';

@Component({
  selector: 'app-room',
  templateUrl: './room.component.html',
  styleUrls: ['./room.component.scss']
})
export class RoomComponent implements OnInit {
  orgData = [];
  orgId;
  clinicData = [];
  floorData = [];
  clinicId;
  floorId;

  constructor(
    private orgService: OrganisationService,
    private clinicService: ClinicService
  ) { }

  ngOnInit() {
    this.getOrganisation();
    this.getBranch();
  }

  getOrganisation()
  {
    this.orgService.getOrganisation().subscribe(data => {
      this.orgData = data['result'];
      // this.orgData.splice(0,0, {MOID: 0, MO_Name: 'Select'});
      // this.clinicForm.patchValue({'OrgName': this.orgData[0]['MOID']});
    });
  }

  getBranch()
  {
    this.clinicService.getBranch('').subscribe(data => {
      this.clinicData = data['result'];
    });
  }

  selectedOrg(e){
    let orgName = e.target.value;
    let orgId = this.orgData.filter(x => x.MO_Name == orgName)[0]['MOID'];
    this.orgId = orgId;

    this.clinicService.getBranch('?id=' + this.orgId).subscribe(data => {
      this.clinicData = data['result'];
    });
  }

  selectedClinic(e){
    let clinicName = e.target.value;
    let clinicId = this.clinicData.filter(x => x.MB_Name == clinicName)[0]['MBID'];
    this.clinicId = clinicId;
  }

  selectedFloor(e){
    let floorName = e.target.value;
    let floorId = this.clinicData.filter(x => x.MB_Name == floorName)[0]['MBID'];
    this.floorId = floorId;
  }
}
