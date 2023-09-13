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

  public getSearchOrgForm():any {
    return this.apiService.get(OrganisationConstants.API.getSearchOrgForm);
  }

  public editOrganisation(request: any):any {
    return this.apiService.get(OrganisationConstants.API.deleteOrganisation + '/' + request);
  }

  public deleteOrganisation(request: any):any {
    return this.apiService.post(OrganisationConstants.API.deleteOrganisation , request);
  }

  public editOrg(request: any):any {
    return this.apiService.post(OrganisationConstants.API.getEditOrgForm , request);
  }

  public searchOrgDtl(request: any):any {
    return this.apiService.post(OrganisationConstants.API.searchOrgDtl , request);
  }
  // public googleRegister(request: any):any {
  //   return this.apiService.post(OrganisationConstants.API.googleRegister , request);
  // }
}
