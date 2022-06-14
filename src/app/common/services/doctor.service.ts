import { Injectable } from "@angular/core";
import { DoctorConstants } from "../constants/doctor.constants";
import { ApiService } from "./api.service";

@Injectable({
  providedIn:'root'
})

export class DoctorService {
  constructor(private apiService: ApiService ) {}

  public submitData(request: any): any {
    return this.apiService.post(DoctorConstants.API.submitData, request);
  }

  public submitPraticeData(request: any): any {
    return this.apiService.post(DoctorConstants.API.submitpracticeData, request);
  }
}
