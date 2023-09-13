import { Injectable } from "@angular/core";
import { patientAppointmentConstants } from "../constants/patientAppointments.constants";
import { ApiService } from "./api.service";

@Injectable({
    providedIn: 'root'
  })

  export class PatientAppointmentService {
    constructor(private apiService: ApiService){}

    public submitData(data: any):any{
        return this.apiService.post(patientAppointmentConstants.API.submitData, data);
    }
    public copyAppointment(data: any):any{
        return this.apiService.post(patientAppointmentConstants.API.copyAppointment, data);
    }

      public getAppointmentForm(data: any): any {
        return this.apiService.post(patientAppointmentConstants.API.getAppointmentForm, data);
      }
      public getAppointmentFormGet(): any {
        return this.apiService.get(patientAppointmentConstants.API.getAppointmentFormGet);
      }
      public getAppointment(): any {
        return this.apiService.get(patientAppointmentConstants.API.getAppointment);
      }
      public getSearchPatientAppointmentForm(): any {
        return this.apiService.get(patientAppointmentConstants.API.getSearchPatientAppointmentForm);
      }
      public getpatientAppointmentSearchDtls(data: any): any {
        return this.apiService.post(patientAppointmentConstants.API.getpatientAppointmentSearchDtls, data);
      }
      public DeletePatientAppointment(data: any): any {
        return this.apiService.post(patientAppointmentConstants.API.DeletePatientAppointment, data);
      }
      public getPatientAppointmentEditForm(data: any): any {
        return this.apiService.post(patientAppointmentConstants.API.getPatientAppointmentEditForm, data);
      }
      public getUploadedFile(data: any): any {
        return this.apiService.post(patientAppointmentConstants.API.getUploadedFile,data);
      }
      public DeleteUploadedFile(data: any): any {
        return this.apiService.post(patientAppointmentConstants.API.DeleteUploadedFile, data);
      }
      public DownloadUploadFile(data: any): any {
        return this.apiService.post(patientAppointmentConstants.API.DownloadUploadFile, data);
      }
      public blankCellAppointment(data): any {
        return this.apiService.post(patientAppointmentConstants.API.blankCellAppointment,data);
      }
}



