import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgToastService } from 'ng-angular-popup';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { ApiService } from '../common/services/api.service';
import { UserRigthsService } from '../common/services/user-rights.service';

@Component({
  selector: 'app-assign-policy',
  templateUrl: './assign-policy.component.html',
  styleUrls: ['./assign-policy.component.scss']
})
export class AssignPolicyComponent implements OnInit {
  userDropdownData:any[]=[]
  policyDropdownData:any[]=[]
  branchDropdownData:any[]=[]
  public form:FormGroup
  dropdownSettings:IDropdownSettings={};
  @Output() closePoup = new EventEmitter();
  public submitted=false
  constructor(private userRightService:UserRigthsService,private fb:FormBuilder,private toast:NgToastService) {
this.form=this.fb.group({
  PolicyName:new FormControl('',Validators.required),
  User:new FormControl('',Validators.required),
  Branch:new FormControl('',Validators.required),
})
   }

  ngOnInit(): void {
    this.getFormFields()
    this.dropdownSettings = {
      idField: 'key',
      textField: 'label',
    };
  }
  getFormFields(){
    
    this.userRightService.getAssignPolicyForm().subscribe(response=>{
this.policyDropdownData=response.result[0].childControl[0].options
this.userDropdownData=response.result[0].childControl[1].options
this.branchDropdownData=response.result[0].childControl[2].options
    })
  }
  submitData(data){
    
    this.submitted= true
    if(this.form.valid){
this.userRightService.AssignPolicyUserRights(data).subscribe(response=>{
  if(response.hasOwnProperty('msg')){
    this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
    this.closePoups();

  } else if(response.hasOwnProperty('err')){
    this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
  }
})
    }

  }
  
  closePoups(){
    this.closePoup.emit();
  }
 

}
