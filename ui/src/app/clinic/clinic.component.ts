import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { OrganisationService } from '../common/services/organisation.service';

@Component({
  selector: 'app-clinic',
  templateUrl: './clinic.component.html',
  styleUrls: ['./clinic.component.scss']
})
export class ClinicComponent implements OnInit {
  clinicForm: FormGroup;
  submitted = true;
  orgData = [];
  countryData = [];
  stateData = [];
  cityData = [];
  orgId: number;
  countryId: number;
  stateId: number;
  cityId: number;
  columnData = [];
  rowData = [];

  constructor(private orgService: OrganisationService) { }

  ngOnInit() {
    this.getOrganisation();
    this.getCountry();
    this.getState();
    this.getCity();
    this.getOrgDetails();
  }

  get clinicControls() {
    return this.clinicForm.controls;
  }

  getOrganisation()
  {
    this.orgService.getOrganisation().subscribe(data => {
      this.orgData = data['result'];
    });
  }

  getCountry()
  {
    this.orgService.getCountry().subscribe(data => {
      this.countryData = data['result'];
    });
  }

  getState()
  {
    this.orgService.getState().subscribe(data => {
      this.stateData = data['result'];
    });
  }

  getCity()
  {
    this.orgService.getCity().subscribe(data => {
      this.cityData = data['result'];
    });
  }

  getOrgDetails()
  {
    this.orgService.getOrgDetails().subscribe(data => {
      debugger;
      this.columnData = Object.keys(data['result'][0]);
      this.rowData = data['result'];
    });
  }

  selectedOrg(e){
    let orgName = e.target.value;
    let orgId = this.orgData.filter(x => x.MO_Name == orgName)[0]['MOID'];
    this.orgId = orgId;
  }

  selectedCountry(e){
    let countryName = e.target.value;
    let countryId = this.countryData.filter(x => x.TD_Name == countryName)[0]['TDID'];
    this.countryId = countryId;
  }

  selectedState(e){
    let stateName = e.target.value;
    let stateId = this.stateData.filter(x => x.TD_Name == stateName)[0]['TDID'];
    this.stateId = stateId;
  }

  selectedCity(e){
    let cityName = e.target.value;
    let cityId = this.cityData.filter(x => x.TD_Name == cityName)[0]['TDID'];
    this.cityId = cityId;
  }

  SubmitData(data){}

}
