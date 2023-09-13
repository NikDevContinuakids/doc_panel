import { Injectable } from '@angular/core';
import { HistoryConstants } from '../constants/history.constants';
import { LoginConstants } from '../constants/login.constants';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  constructor(private apiService: ApiService) {}

  public validCredential(request: any): any {
    return this.apiService.post(LoginConstants.API.validCredential, request);
  }
  public deleteAccount(request: any): any {
    return this.apiService.post(LoginConstants.API.deleteAccount, request);
  }
  public forgetPassword(request: any): any {
    return this.apiService.post(LoginConstants.API.forgetPassword, request);
  }
  public changePassword(request: any): any {
    return this.apiService.post(LoginConstants.API.changePassword, request);
  }

  // public deleteServiceCategory(request:any):any{
  //   return this.apiService.post(HistoryConstants.API.deleteServiceCategory,request)
  // }
}
