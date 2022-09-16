import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { OrganisationService } from '../common/services/organisation.service';
import { ClinicService } from '../common/services/clinic.service';
import { RoomService } from '../common/services/room.service';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { RoomregistrationService } from '../common/services/room-registration.service';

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

  constructor(private roomService: RoomService,
    private toast: NgToastService,
    private roomRegService: RoomregistrationService) { }

  ngOnInit() {
    this.getRoomDtls();
    this.getSearchClinicForm();
  }

  getSearchClinicForm(){
    this.roomRegService.getSearchRoomForm().subscribe(data => {
      this.searchflds.push(data['result']);
    });
  }

  getRoomDtls() {
    this.roomService.getRoomDetails().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.rowData = data['result'];
    });
  }

  deleteRoom(roomId: any){
    try {
      if(confirm("Are you sure to delete this?")) {
        this.roomRegService.DeleteRoom(roomId).subscribe(response => {
          if(response.hasOwnProperty('msg')){
            this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
          } else if(response.hasOwnProperty('err')){
            this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
          }
          this.getRoomDtls();
        });
      }
    } catch(e){}
  }

  searchData(data) {
    this.roomRegService.getRoomSearchDtls(data).subscribe(response => {
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = response['result'];
    });
  }
}
