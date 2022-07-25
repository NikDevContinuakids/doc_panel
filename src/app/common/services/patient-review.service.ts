import { Injectable } from '@angular/core';
import { PatientReviewConstants } from '../constants/patient-review.constant';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class PatientReviewService {

  constructor(private apiService:ApiService) { }

  public getAddPatientreviewForm():any{
    return this.apiService.get(PatientReviewConstants.API.getAddPatientreviewForm);
  }

  public submitPatientReview(data:any):any{
    return this.apiService.post(PatientReviewConstants.API.submitPatientReview,data);
  }
}
