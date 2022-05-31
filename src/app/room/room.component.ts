import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { OrganisationService } from '../common/services/organisation.service';
import { RoomregistrationService } from '../common/services/room-registration.service';
import { RoomService } from '../common/services/room.service';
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
    private roomsService: RoomService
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
    debugger;
    this.roomsService.getRoomDetails().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = data['result'];
    });
  }
   
  getSearchField() {
    this.roomService.getSearchRoomForm().subscribe(data => {
      this.searchflds.push(data['result']);
      //alert(JSON.stringify(data['result']));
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
