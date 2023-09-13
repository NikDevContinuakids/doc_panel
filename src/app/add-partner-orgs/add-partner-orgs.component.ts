import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-add-partner-orgs',
  templateUrl: './add-partner-orgs.component.html',
  styleUrls: ['./add-partner-orgs.component.scss']
})
export class AddPartnerOrgsComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  submitButtonTitle: string;
  title;
  ID;
  constructor(private patientservice:PatientService,private router: Router, private toast:NgToastService,private route:ActivatedRoute) { }

  ngOnInit(): void {
    
    this.route.queryParams.subscribe(params=>{
      this.ID=params['ID']
    })
    if(this.ID){
      this.title = 'Add Partner Orgs';
      this.submitButtonTitle = 'Submit';
      this.editFormFields();
    }else{
      this.title = 'Add Partner Orgs';
      this.submitButtonTitle = 'Submit';
      this.getFormFields();
    }
   
  }
  getFormFields() {
    
    this.patientservice.getAddPartnerOrganisation().subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      } else if (data.hasOwnProperty('err')) {

      }
      // alert(JSON.stringify(data['result']));
    });
  }
  editFormFields(){
   let obj={}
   obj['Id']=this.ID
    this.patientservice.EditPartnerOrgForm(obj).subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      } else if (data.hasOwnProperty('err')) {

      }
      // alert(JSON.stringify(data['result']));
    });
  }
  SubmitData(data) {
   if(!this.ID){
    this.patientservice.submitPartnerOrganisation(data).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        this.router.navigate(['/admin/admin-details/partner-orgs'])
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }    
    })
   }else{
    data['ID']=this.ID
    this.patientservice.submitPartnerOrganisation(data).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        this.router.navigate(['/admin/admin-details/partner-orgs'])
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }    
    }
    );
   }
    
   
   
    // console.log(this.histservice.submitServiceCategoryForm(this.formData).subscribe(response => {
    //   alert(response.msg);
    //   ApiService.closeModal1.next('1');
    // })
  // )
  }

  // SubmitData(){
  //   if(confirm("Would you like to continue? Please confirm! If you want to add Patient Demo user.")) {

  //   }
  // }

  // forms = [];
  // apiJson(){
  //   this.forms = [
  //     {
  //       "key":1,
  //       "label": "Sankalpa Foundation",
  //       "path":""
  //     },
  //     {
  //       "key":2,
  //       "label": "Studds Foundation",
  //       "path":""
  //     },
  //     {
  //       "key":3,
  //       "label": "Lt Atul Kataria Memorial Trust",
  //       "path":""
  //     },
  //     {
  //       "key":4,
  //       "label": "AVATAR FOUNDATION",
  //       "path":""
  //     },
  //   ]
  // }



}
