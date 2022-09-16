import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { OrganisationService } from '../common/services/organisation.service';

@Component({
  selector: 'app-organisation',
  templateUrl: './organisation.component.html',
  styleUrls: ['./organisation.component.scss']
})

export class OrganisationComponent implements OnInit {
  submitButtonTitle = 'Submit';
  clinicForm: FormGroup;
  public form: FormGroup;
  submitted = true;
  orgData = [];
  orgId: number;
  columnData = [];
  rowData = [];
  public searchflds: any[] = [];

  public forms: any[] = [];

  public fields: any[] = [
    {
      type: 'text',
      name: 'firstName',
      label: 'First Name',
      value: '',
      required: true,
    },
    {
      type: 'text',
      name: 'lastName',
      label: 'Last Name',
      value: '',
      required: true,
    }
  ];

  constructor(private orgService: OrganisationService,
    private toast: NgToastService,){
    this.form = new FormGroup({
      fields: new FormControl(JSON.stringify(this.fields)),
    });
  }

  ngOnInit(){
    this.getSearchOrgForm();
    this.getOrgDetails();
  }

  getSearchOrgForm() {
    this.orgService.getSearchOrgForm().subscribe(data => {
      this.searchflds.push(data['result']);
    });
  }

  getOrgDetails(){
    this.orgService.getOrgDetails().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = data['result'];
    });
  }

  deleteOrganisationDetails(orgId: any){
    try {
      if(confirm("Are you sure to delete this?")) {
        this.orgService.deleteOrganisation(orgId).subscribe(response => {
          if(response.hasOwnProperty('msg')){
            this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
          } else if(response.hasOwnProperty('err')){
            this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
          }
          this.getOrgDetails();
        });
      }
    } catch(e){}
  }

  editOrg(clinicId: any){
    try {
        this.orgService.editOrg(clinicId).subscribe(data => {
        });
    } catch(e){}
  }

  searchData(data) {
    this.orgService.searchOrgDtl(data).subscribe(response => {
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = response['result'];
    });
  }
}
