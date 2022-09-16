import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-malin-intelligence-scale-for-indian-children',
  templateUrl: './malin-intelligence-scale-for-indian-children.component.html',
  styleUrls: ['./malin-intelligence-scale-for-indian-children.component.scss'],
})
export class MalinIntelligenceScaleForIndianChildrenComponent
  implements OnInit
{
  public forms: any[] = [];
  ID: string;
  PID: string;
  title: string;
  submitButtonTitle: string;
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.ID = params['ID'];
      this.PID = params['PID'];
      if (this.ID != null && this.ID != undefined && this.ID != '') {
        this.EditData(this.ID);
        this.title = 'Edit Malin Intelligence Scale for Indian Children';
        this.submitButtonTitle = 'Update';
      } else {
        this.getFormFields();
        this.title = 'Add Malin Intelligence Scale for Indian Children';
        this.submitButtonTitle = 'Submit';
      }
    });
  }

  EditData(ID) {
    //   this.histservice.getRoomEditForm(ID).subscribe(response => {
    //   this.forms.push(response['result']);
    // });
  }

  getFormFields() {
    this.histservice
      .getMalinIntelligenceScaleforIndianChildrenForm()
      .subscribe((data) => {
        this.forms.push(data['result']);
      });
  }

  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != '') {
      data['PID'] = this.ID;
      this.histservice
        .submitMalinIntelligenceScaleforIndianChildrenForm(data)
        .subscribe((response) => {
          if (response.hasOwnProperty('msg')) {
            this.toast.success({
              detail: 'Success',
              summary: response['msg'],
              duration: ApiService.PopupTimeout,
            });
          } else if (response.hasOwnProperty('err')) {
            this.toast.error({
              detail: 'Error Message',
              summary: response['err'],
              duration: ApiService.PopupTimeout,
            });
          }
        });
    } else {
      if (this.PID != null && this.PID != undefined && this.PID != '') {
        data['PID'] = this.PID;
      } else {
        data['PID'] = '1';
      }
      this.histservice
        .submitMalinIntelligenceScaleforIndianChildrenForm(data)
        .subscribe((response) => {
          if (response.hasOwnProperty('msg')) {
            this.toast.success({
              detail: 'Success',
              summary: response['msg'],
              duration: ApiService.PopupTimeout,
            });
          } else if (response.hasOwnProperty('err')) {
            this.toast.error({
              detail: 'Error Message',
              summary: response['err'],
              duration: ApiService.PopupTimeout,
            });
          }
        });
    }
  }
}
