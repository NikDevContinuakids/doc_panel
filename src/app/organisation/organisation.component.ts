import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { OrganisationService } from '../common/services/organisation.service';

@Component({
  selector: 'app-organisation',
  templateUrl: './organisation.component.html',
  styleUrls: ['./organisation.component.scss']
})

export class OrganisationComponent implements OnInit {
  clinicForm: FormGroup;
  public form: FormGroup;
  submitted = true;
  orgData = [];
  orgId: number;
  columnData = [];
  rowData = [];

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

  constructor(private orgService: OrganisationService){
    this.getFields();
    this.form = new FormGroup({
      fields: new FormControl(JSON.stringify(this.fields)),
    });
  }

  getFields() {
    this.forms.push(
      [{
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
      }]
    );
    return this.fields;
  }

  ngOnInit(){
    this.getOrganisation();
    this.getOrgDetails();
  }

  get clinicControls(){
    return this.clinicForm.controls;
  }

  getOrganisation(){
    this.orgService.getOrganisation().subscribe(data => {
      this.orgData = data['result'];
    });
  }

  getOrgDetails(){
    this.orgService.getOrgDetails().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0,1);
      this.rowData = data['result'];
    });
  }

  selectedOrg(e){
    let orgName = e.target.value;
    let orgId = this.orgData.filter(x => x.MO_Name == orgName)[0]['MOID'];
    this.orgId = orgId;
  }

  SubmitData(data){}
}
