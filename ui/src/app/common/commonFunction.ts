import { Injectable } from "@angular/core";
import { OrganisationService } from "./services/organisation.service";

@Injectable({
  providedIn:'root'
})

export class CommonFuntion {
  constructor(private orgService: OrganisationService){}

  public async getOrganisation(): Promise<any[]> {
    let orgData = [];
    await (async function() {
      await this.orgService.getOrganisation().toPromise().then(data => {
        orgData = data['result'];
      });
    })();
    return orgData;
  }
}
