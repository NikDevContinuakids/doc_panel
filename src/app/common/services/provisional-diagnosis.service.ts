import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { ProvisionalDiagnosisConstants } from '../constants/ProvisionalDiagnosis.constants';

@Injectable({
  providedIn: 'root'
})
export class ProvisionalDiagnosisService {

  constructor(private apiServies:ApiService) { }

  public getAddProvisionalDiagnosis():any{
    return this.apiServies.get(ProvisionalDiagnosisConstants.API.getAddProvisionalDiagnosis);
  }
  public submitProvisionalDiagnosis(data:any):any{
    return this.apiServies.post(ProvisionalDiagnosisConstants.API.submitProvisionalDiagnosis,data);
  } 
}
