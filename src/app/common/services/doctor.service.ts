import { Injectable } from "@angular/core";
import { DoctorConstants } from "../constants/doctor.constants";
import { ApiService } from "./api.service";

@Injectable({
  providedIn:'root'
})

export class DoctorService {
  constructor(private apiService: ApiService ) {}

  public getFormfields(): any {
    return this.apiService.get(DoctorConstants.API.getFormfields);
  }

  public submitData(request: any): any {
    return this.apiService.post(DoctorConstants.API.submitData, request);
  }

  public editDoctorDetails(request: any): any {
    return this.apiService.post(DoctorConstants.API.editDoctorDetails, request);
  }

  public submitPracticeData(request: any): any {
    return this.apiService.post(DoctorConstants.API.submitpracticeData, request);
  }

  public searchDoctorDtl(request: any): any {
    return this.apiService.post(DoctorConstants.API.searchDoctorDtl, request);
  }

  public deleteDoctorDetails(request: any): any {
    return this.apiService.post(DoctorConstants.API.deleteDoctorDetails, request);
  }

  public getDoctorDtls(): any {
    return this.apiService.get(DoctorConstants.API.getDoctorDtls);
  }

  public getDoctorPracticeForm(request: any): any {
    return this.apiService.post(DoctorConstants.API.getDoctorPracticeForm, request);
  }

  public getSearchDoctorForm(): any {
    return this.apiService.get(DoctorConstants.API.getSearchDoctorForm);
  }
}
