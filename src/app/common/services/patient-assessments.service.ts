import { Injectable } from '@angular/core';
import { AssessemntConstants } from '../constants/assessments.constants';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class PatientAssessmentsService {

  constructor(private apiService: ApiService) { }

  public getAssessmentForm(): any {
    return this.apiService.get(AssessemntConstants.API.getAssessmentForm);
  }
  public getAddCKASAssessmentForm(): any {
    return this.apiService.get(AssessemntConstants.API.getAddCKASAssessmentForm);
  }
  public getAddPHQAssessmentForm(data): any{
    return this.apiService.post(AssessemntConstants.API.getAddPHQAssessmentForm,data);
  }
  public viewPHQAssessmentForm(data): any{
    return this.apiService.post(AssessemntConstants.API.viewPHQAssessmentForm,data);
  }
  public viewHARSAssessmentForm(data): any{
    return this.apiService.post(AssessemntConstants.API.viewHARSAssessmentForm,data);
  }
  public getAddHARSAssessmentForm(data): any{
    return this.apiService.post(AssessemntConstants.API.getAddHARSAssessmentForm,data);
  }
  public getAddHRDSAssessmentForm(data): any{
    return this.apiService.post(AssessemntConstants.API.getAddHRDSAssessmentForm,data);
  }



  public submitCKASAssessmentForm(data:any): any {
    return this.apiService.post(AssessemntConstants.API.submitCKASAssessmentForm,data);
  }
  public submitHRDSAssessmentForm(data:any): any {
    return this.apiService.post(AssessemntConstants.API.submitHRDSAssessmentForm,data);
  }
  public submitHARSAssessmentForm(data:any): any {
    return this.apiService.post(AssessemntConstants.API.submitHARSAssessmentForm,data);
  }
  public submitPHQAssessmentForm(data:any): any {
    return this.apiService.post(AssessemntConstants.API.submitPHQAssessmentForm,data);
  }
}
