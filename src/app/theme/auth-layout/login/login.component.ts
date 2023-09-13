import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import * as sha1 from 'js-sha1';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from 'src/app/common/services/api.service';
import { LoginService } from 'src/app/common/services/login.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})

export class LoginComponent implements OnInit {
  public forms: any[] = [];
  submitted3=false;
  @ViewChild('closebutton') closebutton;

  loginForm = new FormGroup({
    userName: new FormControl('', Validators.required),
    userPswd: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
    ]),
  });
  form3 = new FormGroup({
    email: new FormControl('',[Validators.required,Validators.email,]),
  });

  constructor(
    private _router: Router,
    private obj_loginService: LoginService,
    private toast: NgToastService
  ) {}

  ngOnInit(): void {}

  onSubmit() {
    
    if (this.loginForm.valid) {
      let obj = new Object();
      let pswd = sha1(this.loginForm.value.userPswd);
      obj['username'] = this.loginForm.value.userName;
      obj['pswd'] = pswd;
      this.obj_loginService.validCredential(obj).subscribe((response) => {

        if (response.hasOwnProperty('token')) {
          localStorage.setItem('username', this.loginForm.value.userName);
          localStorage.setItem('AuthToken', response['token']);
          localStorage.setItem('userId', response['userid']);
          localStorage.setItem('branchId', response['branchId']);
          localStorage.setItem('usertype', response['usertype']);
          localStorage.setItem('doctorId', response['doctorId']);
          localStorage.setItem('fcmToken', response['fcmcc']);
          localStorage.setItem('headerUsername',response['Name']);
          if(response['branchId']==''){
            this._router.navigate(['/branch']);
          }else{
            this._router.navigate(['/dashboard']);
          }
        }
        else if (response.hasOwnProperty('err')) {
          this._router.navigate(['/']);
          this.toast.error({
            detail: 'Error Message',
            summary: response['err'],
            duration: ApiService.PopupTimeout,
          });
        }
      });
    }
  }
  closePopUp() {
    if (this.closebutton) {
      this.closebutton.nativeElement.click();
    }
  }
  submitEmail(data){
    
    this.submitted3=true;
    let obj={}
    obj['email']=data.email
  if(  this.form3.valid){
    this.obj_loginService.forgetPassword(obj).subscribe(response=>{
      if(response.hasOwnProperty('msg')){
        this.closePopUp()
        this.toast.success({
          detail: 'Success',
          summary: response['msg'],
          duration: ApiService.PopupTimeout,
        });
      }else if(response.hasOwnProperty('err')){
        this.toast.error({
          detail: 'Error Message',
          summary: response['err'],
          duration: ApiService.PopupTimeout,
        });
      }
    })
  }
  }
}
