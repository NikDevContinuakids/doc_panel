import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { LoginService } from '../common/services/login.service';

@Component({
  selector: 'app-delete-account',
  templateUrl: './delete-account.component.html',
  styleUrls: ['./delete-account.component.scss']
})
export class DeleteAccountComponent implements OnInit {
  form:FormGroup;
  submitted=false
  constructor(private fb:FormBuilder, private loginservice:LoginService,private toast:NgToastService) {
    this.form=this.fb.group({
      phoneNumber:new FormControl('',[Validators.required, Validators.pattern("^[0-9]{10}$"),Validators.maxLength(10)])
    })
   }

  ngOnInit(): void {
  }
  submitData(data){
    
    this.submitted=true
    if(this.form.valid){
      let obj={}
      obj['mobileNo']=data.phoneNumber
      this.loginservice.deleteAccount(obj).subscribe(response=>{
        this.toast.success({
          detail: 'Success',
          summary: response['success'],
          duration: ApiService.PopupTimeout,
        });
      })
    }

  }


}
