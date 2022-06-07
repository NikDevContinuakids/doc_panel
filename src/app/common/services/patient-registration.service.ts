import { Injectable } from "@angular/core";
import { patientRegistrationConstants } from "../constants/patient-registration.constants";
import { ApiService } from "./api.service";

@Injectable({
    providedIn: 'root'
  })

  export class PatientregistrationService {
    constructor(private apiService: ApiService){}

    public AddPatient(data: any):any{
        return this.apiService.post(patientRegistrationConstants.API.AddPatient, data);   
    }
    public AddPatientForm(): any {
        return this.apiService.get(patientRegistrationConstants.API.AddPatientForm); 
      }
      public getPatient():any {
        return this.apiService.get(patientRegistrationConstants.API.getPatient);
      }
      public getpatientEditForm(data: any): any {
        return this.apiService.post(patientRegistrationConstants.API.getpatientEditForm,data); 
      }
      public DeletePatient(data: any): any {
        return this.apiService.post(patientRegistrationConstants.API.DeletePatient,data); 
      }
      public searchPatientForm(): any {
        return this.apiService.get(patientRegistrationConstants.API.searchPatientForm); 
      }
      public searchPatientDtl(data: any): any {
        return this.apiService.post(patientRegistrationConstants.API.searchPatientDtl, data);
      }
      public getUploadForm():any {
        return this.apiService.get(patientRegistrationConstants.API.getUploadForm);
      }
      public addPatientFile(data: any):any{
        return this.apiService.post(patientRegistrationConstants.API.addPatientFile, data);     
    }
         
}

