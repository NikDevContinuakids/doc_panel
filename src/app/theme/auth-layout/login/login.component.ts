import { Component, OnInit } from '@angular/core';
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

  loginForm = new FormGroup({
    userName: new FormControl('', Validators.required),
    userPswd: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
    ]),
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
        if (response.hasOwnProperty('result')) {
          localStorage.setItem('username', this.loginForm.value.userName);
          localStorage.setItem('AuthToken', response['result']);
          this._router.navigate(['/dashboard']);
        } else if (response.hasOwnProperty('err')) {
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
}
