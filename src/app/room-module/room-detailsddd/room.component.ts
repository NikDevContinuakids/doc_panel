import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ClinicService } from 'src/app/common/services/clinic.service';
import { OrganisationService } from 'src/app/common/services/organisation.service';
import { RoomregistrationService } from 'src/app/common/services/room-registration.service';
import { RoomService } from 'src/app/common/services/room.service';
@Component({
  selector: 'app-room',
  templateUrl: './room.component.html',
  styleUrls: ['./room.component.scss']
})
export class RoomComponent implements OnInit {
  public searchflds: any[] = [];
  clinicForm: FormGroup;
  public form: FormGroup;
  orgData = [];
  clinicData = [];
  columnData = [];
  rowData = [];
  floorData = [];

  constructor(
    private roomService: RoomregistrationService,
    private orgService: OrganisationService,
    private roomsService: RoomService,
    private clinicService: ClinicService
  ) { }

  ngOnInit() {
    this.getOrganisation();
    this.getBranch();
    this.getFloor();
    this.getSearchField();
    this.getRoomDetails();
  }

  getOrganisation() {
    this.orgService.getOrganisation().subscribe(data => {
      this.orgData = data['result'];
    });
  }

  getFloor() {
    this.roomService.getFloor().subscribe(data => {
      this.floorData = data['result'];
    });
  }

  getBranch() {
    this.roomService.getClinic().subscribe(data => {
      this.clinicData = data['result'];
    });
  }

  getRoomDetails() {
    this.roomsService.getRoomDetails().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = data['result'];
    });
  }

  getSearchField() {
    // this.roomService.getSearchRoomForm().subscribe(data => {
    //   console.log(data['result'])
    //   this.searchflds.push(data['result']);
    // });

    this.clinicService.getSearchClinicForm().subscribe(data => {
      console.log(data['result']);
      this.searchflds.push(data['result']);
    });
  }

  searchData(data) {
    this.roomService.getRoomSearchDtls(data).subscribe(response => {
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = response['result'];
    });
  }

  DeleteRow(ID) {
    if(confirm("Are you sure to delete this?")) {
      this.roomService.DeleteRoom(ID).subscribe(response => {
        alert(response.msg);
        this.getRoomDetails();
      });
    }
  }
}


