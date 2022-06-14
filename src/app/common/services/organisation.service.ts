import { Injectable } from "@angular/core";
import { OrganisationConstants } from "../constants/organisation.constants";
import { ApiService } from "./api.service";

@Injectable({
  providedIn: 'root'
})

export class OrganisationService {
  constructor(private apiService: ApiService){}

  public submitData(data: any):any {
    return this.apiService.post(OrganisationConstants.API.submitData, data);
  }

  public route(data: any):any {
    return this.apiService.post(OrganisationConstants.API.route, data);
  }

  public getOrganisation():any {
    return this.apiService.get(OrganisationConstants.API.getOrganisation);
  }

  public getCountry(): any {
    return this.apiService.get(OrganisationConstants.API.getCountry);
  }

  public getState(): any {
    return this.apiService.get(OrganisationConstants.API.getState);
  }

  public getCity(): any {
    return this.apiService.get(OrganisationConstants.API.getCity);
  }

  public getOrgDetails():any {
    return this.apiService.get(OrganisationConstants.API.getOrgDetails);
  }

  public getTimePeriod():any {
    return this.apiService.get(OrganisationConstants.API.getTimePeriod);
  }

  public getAddOrgForm():any {
    return this.apiService.get(OrganisationConstants.API.getAddOrgForm);
  }
}
