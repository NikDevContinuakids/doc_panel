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
  Id: string;
  PID: string;
  AID;
  constructor(
    private SessionnotesService: SessionNoteService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) { }

  ngOnInit(): void {
    
    this.AID=localStorage.getItem('appointmentId')
    this.PID=localStorage.getItem('patientPid')

    this.route.queryParams.subscribe(params => {
      this.AID = params['AID'];
      this.PID = params['PID'];
      // if (this.AID != null && this.AID != undefined && this.AID != "") {
      //   this.EditData();
      //   this.title = 'Add Session Note';
      //   this.submitButtonTitle = 'Submit';
      // }
      // else {
        this.getFormFields();
        this.title = 'Add Session Note';
        this.submitButtonTitle = 'Submit';
      // }
    })
  }

 
  getFormFields() {
    let obj={}
    obj['Aid']=this.AID
    obj['PID']=this.PID
    this.SessionnotesService.getAddSessionNotesForm(obj).subscribe(data => {
      

      this.forms.push(data['result']);
      this.Id=data.Id
    });
  }
  SubmitData(data) {
    
    if (this.Id != null && this.Id != undefined && this.Id != "") {
      data["PID"] = this.PID;
      data["AID"] = this.AID;
      data["ID"] = this.Id;
      this.SessionnotesService.submitSessionNotesForm(data).subscribe(response => {
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });
    }
    else {
      data["PID"] = this.PID;
      data["AID"] = this.AID;
      this.SessionnotesService.submitSessionNotesForm(data).subscribe(response => {
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });

    }
  }

}
