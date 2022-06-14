import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-doctor-details',
  templateUrl: './doctor-details.component.html',
  styleUrls: ['./doctor-details.component.scss']
})
export class DoctorDetailsComponent implements OnInit {
  submitted = true;
  orgData = [];
  orgId: number;

  countryData = [];
  countryId: number;

  stateData = [];
  stateId: number;

  cityData = [];
  cityId: number;

  columnData = [];
  rowData = [];

  constructor() { }

  ngOnInit(): void {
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
}
