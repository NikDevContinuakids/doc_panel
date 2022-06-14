import { Injectable } from "@angular/core";
import { ClinicConstants } from "../constants/clinic.constants";
import { ApiService } from "./api.service";

@Injectable({
  providedIn:'root'
})

export class ClinicService {

  constructor(private apiService: ApiService ) {}

  public submitData(request: any): any {
    return this.apiService.post(ClinicConstants.API.submitData, request);
  }
  public getBranch(request: any): any {
    return this.apiService.get(ClinicConstants.API.getBranch + request);
  }
  public getAddClinicForm(): any {
    return this.apiService.get(ClinicConstants.API.getAddClinicForm);
  }  
  public getfields(request: any): any {
    return this.apiService.get(ClinicConstants.API.getfields + request);
  }
}
