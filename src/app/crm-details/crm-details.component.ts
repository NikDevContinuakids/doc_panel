import { Component, OnInit } from '@angular/core';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { CRMService } from '../common/services/crm.service';

@Component({
  selector: 'app-crm-details',
  templateUrl: './crm-details.component.html',
  styleUrls: ['./crm-details.component.scss'],
})
export class CrmDetailsComponent implements OnInit {
  MenuItem: any[] = [];
  fields: any[] = [];
  forms: any[] = [];
  columnData: any[] = [];
  rowData: any[] = [];
  submitButtonTitle = 'Submit';
  id: number;

  constructor(private crmService: CRMService, private toast: NgToastService) {}

  ngOnInit(): void {
    this.getMenuItems();
    this.getDashboardItems();
    this.getBroadcastForm();
    this.getBroadcastDetails();
  }

  getMenuItems() {
    this.crmService.getCRMMenu().subscribe((response) => {
      this.MenuItem = response['result'];
    });
  }

  getBroadcastDetails() {
    this.crmService.getBroadcastDetails().subscribe((response) => {
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = response['result'];
    });
  }

  getDashboardItems() {
    this.crmService.crmdashboardcard().subscribe((response) => {
      this.fields = response['result'];
    });
  }

  getBroadcastForm() {
    this.crmService.AddBrodcastForm().subscribe((response) => {
      this.forms.push(response['result']);
    });
  }

  getEditBroadcastForm(id: number) {
    this.submitButtonTitle = 'Update';
    this.id = id;
    this.crmService.EditBrodcastForm(id).subscribe((response) => {
      this.forms = [];
      this.forms.push(response['result']);
    });
  }

  SubmitData(data) {
    if (this.submitButtonTitle == 'Update') data['ID'] = this.id;

    this.crmService.submitBrodcastForms(data).subscribe((response) => {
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
      this.getBroadcastDetails();
      ApiService.broadcastSubject.next('');
    });
  }

  deleteBroadcast(clinicId: any) {
    try {
      if (confirm('Are you sure to delete this?')) {
        this.crmService.deleteBroadcast(clinicId).subscribe((response) => {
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
          this.getBroadcastDetails();
          ApiService.broadcastSubject.next('');
        });
      }
    } catch (e) {}
  }
}
