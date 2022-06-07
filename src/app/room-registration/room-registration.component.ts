import { Component, OnInit } from '@angular/core';
import { RoomregistrationService } from '../common/services/room-registration.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-room-registration',
  templateUrl: './room-registration.component.html',
  styleUrls: ['./room-registration.component.scss']
})

export class RoomRegistrationComponent implements OnInit {
  public forms: any[] = [];
  ID: string;
  title: string;
  submitButtonTitle: string;
  constructor(
    private roomService: RoomregistrationService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.EditData(this.ID);
        this.title = 'Edit Room';
        this.submitButtonTitle = 'Update';
      } 
      else {
        this.getFormFields();
        this.title = 'Add Room';
        this.submitButtonTitle = 'Submit';
      }
    })
  }

  EditData(ID) {
      this.roomService.getRoomEditForm(ID).subscribe(response => { 
      this.forms.push(response['result']);  
    });
  }

  getFormFields() {
    this.roomService.getRoomForm().subscribe(data => {
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result'])); 
    });
  }

  SubmitData(data) {   
    if (this.ID != null && this.ID != undefined && this.ID != "") {  
      data["ID"] =this.ID;
      this.roomService.submitData(data).subscribe(response => {  
        alert(response.msg);       
      });   
    }  
    else{  
      this.roomService.submitData(data).subscribe(response => {  
        alert(response.data.RoomId + ' : ' + response.msg);       
      });  
    }  
  }     
}   