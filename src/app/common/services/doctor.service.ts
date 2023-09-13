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
  public getDetailedCreditReceipt(request: any): any {
    return this.apiService.post(DoctorConstants.API.getDetailedCreditReceipt, request);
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

  public confirmAppointment(request: any): any {
    return this.apiService.post(DoctorConstants.API.confirmAppointment, request);
  }
  public getAllAppointmentDetail(request: any): any {
    return this.apiService.post(DoctorConstants.API.getAllAppointmentDetail, request);
  }

  public userRightsData(request: any): any {
    return this.apiService.post(DoctorConstants.API.userRightsData, request);
  }

  public AddSearchAppointmentScene(request: any): any {
    return this.apiService.post(DoctorConstants.API.AddSearchAppointmentScene, request);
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
  public AddReportform(): any {
    return this.apiService.get(DoctorConstants.API.AddReportform);
  }
  public getCollectionAdminReport(): any {
    return this.apiService.get(DoctorConstants.API.getCollectionAdminReport);
  }
  public getAddTherapistForm(): any {
    return this.apiService.get(DoctorConstants.API.getAddTherapistForm);
  }
  public submitTherapistForm(request: any): any {
    return this.apiService.post(DoctorConstants.API.submitTherapistForm, request);
  }
  public getDoctorProfile(): any {
    return this.apiService.get(DoctorConstants.API.getDoctorProfile);
  }
  public addDoctorProfile(request: any): any {
    return this.apiService.post(DoctorConstants.API.addDoctorProfile, request);
  }
  public invoiceDetails(request: any): any {
    return this.apiService.post(DoctorConstants.API.invoiceDetails, request);
  }
  public getPrescriptionDtl(request: any): any {
    return this.apiService.post(DoctorConstants.API.getPrescriptionDtl, request);
  }
  public getDetailedViewInvoice(request: any): any {
    return this.apiService.post(DoctorConstants.API.getDetailedViewInvoice, request);
  }
}
