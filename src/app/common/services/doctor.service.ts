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

  public submitDoctorPatientServiceData(request: any): any {
    return this.apiService.post(DoctorConstants.API.submitDoctorPatientServiceData, request);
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

  public getAllAppointment(): any {
    return this.apiService.get(DoctorConstants.API.getAllAppointment);
  }
  public getSearchAllAppointment(): any {
    return this.apiService.get(DoctorConstants.API.getSearchAllAppointment);
  }

  public getAllAppointmentDetail(request: any): any {
    return this.apiService.post(DoctorConstants.API.getAllAppointmentDetail, request);
  }

  public cancelAppointment(request: any): any {
    return this.apiService.post(DoctorConstants.API.cancelAppointment, request);
  }
  public checkInAppointment(request: any): any {
    return this.apiService.post(DoctorConstants.API.checkInAppointment, request);
  }
  public checkOutAppointment(request: any): any {
    return this.apiService.post(DoctorConstants.API.checkOutAppointment, request);
  }
  public copyAppointment(request: any): any {
    return this.apiService.post(DoctorConstants.API.copyAppointment, request);
  }
  public getDoctorMenu(request: any): any {
    return this.apiService.post(DoctorConstants.API.getDoctorMenu, request);

  }
  public getDoctorPatientServiceField(): any {
    return this.apiService.get(DoctorConstants.API.getDoctorPatientServiceField);
  }
  public getServices(): any {
    return this.apiService.get(DoctorConstants.API.getServices);
  }
  public deleteServices(request: any): any {
    return this.apiService.post(DoctorConstants.API.deleteServices, request);
  }
  public editService(request: any): any {
    return this.apiService.post(DoctorConstants.API.getDoctorPatientServiceField, request);
  }
}
