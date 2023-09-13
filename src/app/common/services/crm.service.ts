import { Injectable } from "@angular/core";
import { CRMConstants } from "../constants/crm.constants";
import { ApiService } from "./api.service";

@Injectable({
  providedIn:'root'
})

export class CRMService {
  constructor(private apiService: ApiService ) {}

  public getCRMMenu(): any {
    return this.apiService.get(CRMConstants.API.getCRMMenu);
  }

  public getBroadcastDetails(): any {
    return this.apiService.get(CRMConstants.API.getBroadcastdtls);
  }
  public getAllArticles(): any {
    return this.apiService.get(CRMConstants.API.getAllArticles);
  }

  public AddBrodcastForm(): any {
    return this.apiService.get(CRMConstants.API.AddBrodcastForm);
  }

  public crmdashboardcard(): any {
    return this.apiService.get(CRMConstants.API.crmdashboardcard);
  }

  public submitBrodcastForms(request: any): any {
    return this.apiService.post(CRMConstants.API.submitBrodcastForms, request);
  }

  public deleteBroadcast(request: any): any {
    return this.apiService.post(CRMConstants.API.deleteBroadcast, request);
  }
  public deleteArticle(request: any): any {
    return this.apiService.post(CRMConstants.API.deleteArticle, request);
  }

  public EditBrodcastForm(request: any): any {
    return this.apiService.post(CRMConstants.API.AddBrodcastForm, request);
  }
}
