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
    public showParticularPatientAppointment(data: any):any{
      return this.apiService.post(patientRegistrationConstants.API.showParticularPatientAppointment, data);
  }
    public AddPatientForm(): any {
        return this.apiService.get(patientRegistrationConstants.API.AddPatientForm);
      }
      public AddPatientFormAfterCheck(): any {
        return this.apiService.get(patientRegistrationConstants.API.AddPatientFormAfterCheck);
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
      public addPatientFile(formData: any):any{
        return this.apiService.post(patientRegistrationConstants.API.addPatientFile, formData);
    }
    public AddCreditForm(data:any): any {
      return this.apiService.post(patientRegistrationConstants.API.AddCreditForm,data);
    }
    public AddPatientCredit(data: any): any {
      return this.apiService.post(patientRegistrationConstants.API.AddPatientCredit,data);
    }
    public getCreditEditForm(data: any): any {
      return this.apiService.post(patientRegistrationConstants.API.getCreditEditForm,data);
    }
    public getPatientCredit(data:any): any {
      return this.apiService.post(patientRegistrationConstants.API.getPatientCredit,data);
    }
    public showParticularPatientInvoice(data:any): any {
      return this.apiService.post(patientRegistrationConstants.API.showParticularPatientInvoice,data);
    }
    public getDuebalance(data:any): any {
      return this.apiService.post(patientRegistrationConstants.API.getDuebalance,data);
    }
    public showParticularPatientDueInvoice(data:any): any {
      return this.apiService.post(patientRegistrationConstants.API.showParticularPatientDueInvoice,data);
    }
    public deleteCreatedInvoice(data:any): any {
      return this.apiService.post(patientRegistrationConstants.API.deleteCreatedInvoice,data);
    }
    public DeletePatientCredit(data: any): any {
      return this.apiService.post(patientRegistrationConstants.API.DeletePatientCredit,data);
    }
    public searchCreditForm(): any {
      return this.apiService.get(patientRegistrationConstants.API.searchCreditForm);
    }
    public searchCreditDtl(data: any): any {
      return this.apiService.post(patientRegistrationConstants.API.searchCreditDtl, data);
    }
    public getConcentForm():any {
      return this.apiService.get(patientRegistrationConstants.API.getConcentForm);
    }
    public addConsentForm(formData: any):any{
      return this.apiService.post(patientRegistrationConstants.API.addConsentForm, formData);
  }
  public getUploadedConsentForm(data: any): any {
    return this.apiService.post(patientRegistrationConstants.API.getUploadedConsentForm,data);
  }
  public DeleteConsentForm(data: any): any {
    return this.apiService.post(patientRegistrationConstants.API.DeleteConsentForm,data);
  }
  public AddPackageForm(): any {
    return this.apiService.get(patientRegistrationConstants.API.AddPackageForm);
  }
  public DownloadUploadConsentFile(data: any): any {
    return this.apiService.post(patientRegistrationConstants.API.DownloadUploadConsentFile,data);
  }

  public doctorOutOffice(request): any {
    return this.apiService.post(
      patientRegistrationConstants.API.doctorOutOffice,request
    );
  }
}

