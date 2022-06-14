import { Injectable } from "@angular/core";
import { Validators } from "@angular/forms";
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

  public bindValidations(validations: any) {
    if (validations.length > 0) {
      const validList = [];
      validations.forEach(valid => {
        // validList.push(valid.validator);
        validList.push(this.validationsType(valid));
      });
      return validList;
    }
    return null;
  }

  private validationsType(valid) {
    switch(valid.name) {
      case 'required':
        return Validators.required;
      case 'email':
        return Validators.email;
      case 'pattern':
        return Validators.pattern(new RegExp(valid.pattern));
    }
    return null;
  }
}


