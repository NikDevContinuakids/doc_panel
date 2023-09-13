import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { OrganisationService } from '../common/services/organisation.service';
import { Title } from '@angular/platform-browser';
import { DoctorService } from '../common/services/doctor.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-organisation',
  templateUrl: './organisation.component.html',
  styleUrls: ['./organisation.component.scss']
})

export class OrganisationComponent implements OnInit {
  public showData=true;
  submitButtonTitle = 'Submit';
  clinicForm: FormGroup;
  public form: FormGroup;
  showSpinner = false;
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
  hello: any;

  constructor(private orgService: OrganisationService,
    private obj_DoctorService: DoctorService,
    private router: Router,
    public title: Title,
    private toast: NgToastService,){
    this.form = new FormGroup({
      fields: new FormControl(JSON.stringify(this.fields)),
    });
  }

  ngOnInit(){
    
    let routingDetails=this.router.url
    if(routingDetails=="/admin/admin-details"){
      this.showData=false
    }
    this.showSpinner = true;
    this.getSearchOrgForm();
    this.getOrgDetails();
    
    this.hello= this.title.getTitle();
    this.userRightsData();
  }

  rightsData;
  rightsDataView;
  rightsDataAdd;
  rightsDataDelete;
  rightsDataActive;
  rightsDataEdit;
  notRights;
  userRightsData() {
    // let pageUrl;
   
    // pageUrl = this.router.url.split('/');
    // pageUrl = pageUrl[2];
    let obj = {};
    // if(this.router.url=="/admin/admin-details"){
    //   pageUrl="organisation"
    // }
    obj['pageUrl'] = "organisation";
    this.obj_DoctorService.userRightsData(obj).subscribe((response) => {
      this.rightsData = response['result'];
      this.rightsDataView = response['result'][0]['Assign'];
      this.rightsDataAdd = response['result'][1]['Assign'];
      this.rightsDataEdit = response['result'][2]['Assign'];
      this.rightsDataDelete = response['result'][3]['Assign'];
      this.rightsDataActive = response['result'][4]['Assign'];

      if(this.rightsDataView==false && this.rightsDataAdd==false
        && this.rightsDataDelete==false && this.rightsDataActive==false && this.rightsDataEdit==false){
          this.notRights = 'You are not allowed to this page';
      }
    });
  }

  getSearchOrgForm() {
    this.orgService.getSearchOrgForm().subscribe(data => {
      this.searchflds.push(data['result']);
    });
  }

  getOrgDetails(){
    this.orgService.getOrgDetails().subscribe(data => {
      this.showSpinner = false;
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
