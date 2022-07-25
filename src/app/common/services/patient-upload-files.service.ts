import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { PatientUploadFilesConstant } from '../constants/PatientUploadFiles.constant';

@Injectable({
  providedIn: 'root'
})
export class PatientUploadFilesService {

  constructor(private apiService: ApiService) { }

  public getPatientUploadFilesbox():any{
    return this.apiService.get(PatientUploadFilesConstant.API.getPatientUploadFilesbox)
  }
  

  public submitPatientUploadFiles(data:any):any{
    return this.apiService.post(PatientUploadFilesConstant.API.submitPatientUploadFiles,data)
  }
}
