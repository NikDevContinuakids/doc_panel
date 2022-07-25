import { Component, OnInit, TemplateRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { SessionNoteService } from '../common/services/session-note.service';

@Component({
  selector: 'app-add-session-note',
  templateUrl: './add-session-note.component.html',
  styleUrls: ['./add-session-note.component.scss']
})
export class AddSessionNoteComponent implements OnInit {

  public forms: any[] = [];
  submitButtonTitle: string;
  title: string;
  ID: string;
  PID: string;

  constructor(
    private SessionnotesService: SessionNoteService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => { 
      this.ID = params['ID']; 
      this.PID = params['PID']; 
      if (this.ID != null && this.ID != undefined && this.ID != "") { 
        this.EditData(this.ID); 
        this.title = 'Edit Add Session Note'; 
        this.submitButtonTitle = 'Update'; 
      } 
      else { 
        this.getFormFields(); 
        this.title = 'Add Session Note'; 
        this.submitButtonTitle = 'Submit'; 
      } 
    })
  }

  EditData(ID) {
     //   this.histservice.getRoomEditForm(ID).subscribe(response => { 
    //   this.forms.push(response['result']);  
    // });
  }
  getFormFields() {
    this.SessionnotesService.getAddSessionNotesForm().subscribe(data => {
      this.forms.push(data['result']);
      // alert(JSON.stringify(data['result'])); 
    });
  }
  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["PID"] = this.ID;
      this.SessionnotesService.submitSessionNotesForm(data).subscribe(response => {
        // alert(response.msg);
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });
    }
    else {
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] = this.PID;
      }
      else {
        data["PID"] = "1";
      }
      this.SessionnotesService.submitSessionNotesForm(data).subscribe(response => {
        // alert(response.msg);
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });

    }
  }

}
