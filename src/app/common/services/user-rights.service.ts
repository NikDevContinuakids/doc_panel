import { Injectable } from '@angular/core';
import { userRightsConstants } from '../constants/user-rigths.constants';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class UserRigthsService {
  constructor(private apiService: ApiService) {}

  public getRights(): any {
    return this.apiService.get(
      userRightsConstants.API.getRights
    );
  }

  public AddCreateUserForm(): any {
    return this.apiService.get(userRightsConstants.API.AddCreateUserForm);
  }

  public SubmitData(request: any): any {
    return this.apiService.post(userRightsConstants.API.SubmitData, request);
  }

  public getUserDetails(): any {
    return this.apiService.get(userRightsConstants.API.getUserDetails);
  }

  public deleteUserDetails(request: any): any {
    return this.apiService.post(userRightsConstants.API.deleteUserDetails, request);
  }

  public changeUserStatus(request: any): any {
    return this.apiService.post(userRightsConstants.API.changeUserStatus, request);
  }

  public editUserDetails(request: any): any {
    return this.apiService.post(userRightsConstants.API.editUserDetails, request);
  }

  public getFieldForEdit(request: any): any {
    return this.apiService.post(userRightsConstants.API.AddCreateUserForm, request);
  }

  public searchUserForm(): any {
    return this.apiService.get(userRightsConstants.API.searchUserForm);
  }

  public searchUserDtl(request: any): any {
    return this.apiService.post(userRightsConstants.API.searchUserDtl, request);
  }

  public submitUserRights(request: any): any {
    return this.apiService.post(userRightsConstants.API.submitUserRights, request);
  }

  public getPolicyCreationForm(): any {
    return this.apiService.get(userRightsConstants.API.getPolicyCreationForm);
  }
  public getAssignPolicyForm(): any {
    return this.apiService.get(userRightsConstants.API.getAssignPolicyForm);
  }

  public getPolicyDetails(): any {
    return this.apiService.get(userRightsConstants.API.getPolicyDetails);
  }
  public getAllPolicy(): any {
    return this.apiService.get(userRightsConstants.API.getAllPolicy);
  }

  public AssignPolicyUserRights(request: any): any {
    return this.apiService.post(userRightsConstants.API.AssignPolicyUserRights, request);
  }
  public deletePolicyDetails(request: any): any {
    return this.apiService.post(userRightsConstants.API.deletePolicyDetails, request);
  }
}
