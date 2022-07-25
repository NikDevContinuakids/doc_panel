import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-st-oroperipheral-exam',
  templateUrl: './st-oroperipheral-exam.component.html',
  styleUrls: ['./st-oroperipheral-exam.component.scss']
})
export class STOroperipheralExamComponent implements OnInit {
  public forms: any[] = [];
  ID: string;
  PID: string;
  title: string;
  submitButtonTitle: string;
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      this.PID = params['PID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.EditData(this.ID);
        this.title = 'Edit ST Oroperipheral Exam';
        this.submitButtonTitle = 'Update';
      }
      else {
        this.getFormFields();
        this.title = 'Add ST Oroperipheral Exam';
        this.submitButtonTitle = 'Submit';
      }
    })
  }

  EditData(ID) {
    //   this.histservice.getRoomEditForm(ID).subscribe(response => {
    //   this.forms.push(response['result']);
    // });
  }

  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["ID"] =this.ID;
      this.histservice.submitSTOroperipheralExamForm(data).subscribe(response => {
        alert(response.msg);
      });
    }
    else{
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] =this.PID;
      }
      else {
        data["PID"] ="1";
      }
      this.histservice.submitSTOroperipheralExamForm(data).subscribe(response => {
        alert(response.msg);
      });
    }
  }
  getFormFields() {
    this.histservice.getSTOroperipheralExamForm().subscribe(data => {
      this.forms.push(data['result']);
    });
  }

}
