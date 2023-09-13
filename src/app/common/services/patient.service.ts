import { Injectable } from '@angular/core';
import { patientAppointmentConstants } from '../constants/patientAppointments.constants';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  constructor(private apiService: ApiService) {}

  public getMedProfileField(request): any {
    return this.apiService.post(
      patientAppointmentConstants.API.getMedicalProfileField,request
    );
  }
  public getMedPastConsult(request): any {
    return this.apiService.post(
      patientAppointmentConstants.API.getMedPastConsult,request
    );
  }
  public patientExamHistory(request): any {
    return this.apiService.post(
      patientAppointmentConstants.API.patientExamHistory,request
    );
  }
  public patientMedicalHistory(request): any {
    return this.apiService.post(
      patientAppointmentConstants.API.patientMedicalHistory,request
    );
  }

 

  public getAddInspectionsForm(): any {
    return this.apiService.get(
      patientAppointmentConstants.API.getAddInspectionsForm
    );
  }

  public submitData(request: any): any {
    return this.apiService.post(
      patientAppointmentConstants.API.submitInspectionsData, request
    );
  }

  public getPatientAllHistory(): any {
    return this.apiService.get(
      patientAppointmentConstants.API.getPatientAllHistory
    );
  }

  public getSessionProgress(request): any {
    return this.apiService.post(
      patientAppointmentConstants.API.getSessionProgress,request
    );
  }



  public getPatientSearchHistory(request): any {
    return this.apiService.post(
      patientAppointmentConstants.API.getPatientSearchHistory,request
    );
  }
  

  public getAllPatient(): any {
    return this.apiService.get(
      patientAppointmentConstants.API.getAllPatient
    );
  }
  public getAddPartnerOrganisation(): any {
    return this.apiService.get(
      patientAppointmentConstants.API.getAddPartnerOrganisation
    );
  }

 
  public EditPartnerOrgForm(request): any {
    return this.apiService.post(
      patientAppointmentConstants.API.EditPartnerOrgForm,request
    );
  }
  public submitPartnerOrganisation(request): any {
    return this.apiService.post(
      patientAppointmentConstants.API.submitPartnerOrganisation,request
    );
  }
  public getPartnerOrg(request): any {
    return this.apiService.post(
      patientAppointmentConstants.API.getPartnerOrg,request
    );
  }
 
  public DeletePartnerOrg(request): any {
    return this.apiService.post(
      patientAppointmentConstants.API.DeletePartnerOrg,request
    );
  }
  public getPartnerOrgList(): any {
    return this.apiService.get(
      patientAppointmentConstants.API.getPartnerOrgList
    );
  }
  public getPatientPartnerOrg(request): any {
    return this.apiService.post(
      patientAppointmentConstants.API.getPatientPartnerOrg,request
    );
  }
  public DeletePatientPartnerOrg(request): any {
    return this.apiService.post(
      patientAppointmentConstants.API.DeletePatientPartnerOrg,request
    );
  }
  public AddPartnerOrgPatient(request): any {
    return this.apiService.post(
      patientAppointmentConstants.API.AddPartnerOrgPatient,request
    );
  }
  public patientSessionNotes(request): any {
    return this.apiService.post(
      patientAppointmentConstants.API.patientSessionNotes,request
    );
  }
  public patientProvisionalDiagnosis(request): any {
    return this.apiService.post(
      patientAppointmentConstants.API.patientProvisionalDiagnosis,request
    );
  }
 

}
