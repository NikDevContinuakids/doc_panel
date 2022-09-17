import { Injectable } from '@angular/core';
import { patientAppointmentConstants } from '../constants/patientAppointments.constants';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  constructor(private apiService: ApiService) {}

  public getMedProfileField(): any {
    return this.apiService.get(
      patientAppointmentConstants.API.getMedicalProfileField
    );
  }

  public getMedPastConsult(): any {
    return this.apiService.get(
      patientAppointmentConstants.API.getMedPastConsult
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

  public getSessionProgress(): any {
    return this.apiService.get(
      patientAppointmentConstants.API.getSessionProgress
    );
  }

}
