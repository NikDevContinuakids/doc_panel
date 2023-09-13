import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import {Router, ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DynamicFormBuilderComponent } from '../common/dynamic-form-builder.component';
import { FormBuilder, FormControl, FormGroup, RequiredValidator, Validators } from '@angular/forms';
import { historyService } from '../common/services/history.service';
import { Country, State, City }  from 'country-state-city';

@Component({
  selector: 'app-patient-registration',
  templateUrl: './patient-registration.component.html',
  styleUrls: ['./patient-registration.component.scss'],
})
export class PatientRegistrationComponent implements OnInit {
  public forms: any[] = [];
  public forms4: any[] = [];
  @ViewChild('country') country: ElementRef
  @ViewChild('city') city: ElementRef
  @ViewChild('state') state: ElementRef
  countries = Country.getAllCountries();
  states = null;
  cities = null;
  selectedCountry;
  selectedState;
  selectedCity;
  
  public formsFields: any[] = [];
  title: string;
  formData = new FormData();
  formData2 = new FormData();

  public form:FormGroup;
  public form2:FormGroup;

  submitButtonTitle: string;
  ID: string;
  PID:string;
  navigateUrl;
  @ViewChild(DynamicFormBuilderComponent)
  DynamicFormBuilderCom: DynamicFormBuilderComponent;
  parentDetails: boolean=false;
  hel2: any[];
  hel: any;
  patientDetails: boolean;
  patientDetails2: boolean;
  outSider: boolean;
  outSider2: boolean;
  others:boolean;
  others2:boolean;
  public submitted= false;
  refferal;
  code;
  date:any=(new Date()).toISOString().substring(0,10);
  menuData: any;
  showSpinner = false;
  routingId: string;
  routingName: string;
  routingDetails= false;
  dataWidth;
  constructor(
    private patientService: PatientregistrationService,
    private router: Router,
    private fb: FormBuilder,
    private histservice:historyService,
    private route: ActivatedRoute,
    private toast: NgToastService
  ) {
    this.form=this.fb.group({
    //  Clinic: new FormControl('',Validators.required),
      pname: new FormControl('',Validators.required),
      countryCode: new FormControl(91,Validators.required),
      mobile: new FormControl('',[Validators.required, Validators.pattern("^[0-9]{8,15}$"),Validators.minLength(8),Validators.maxLength(15)]),
      passportNumber: new FormControl(''),
      referredBy: new FormControl(''),
      Guardian: new FormControl(''),
      Relation: new FormControl(''),
      otherRelation: new FormControl(''),
      check:new FormControl(false)

    });
    this.form2=this.fb.group({
      refferal: new FormControl(''),
      code: new FormControl('',[Validators.pattern("^[0-9]{14}$"),Validators.maxLength(14)]),
      pname: new FormControl('',Validators.required),
      email: new FormControl('',[Validators.email]),
      countryCode: new FormControl(91,Validators.required),
      mobile: new FormControl('',[Validators.required,Validators.pattern("^[0-9]{8,15}$"),Validators.minLength(8),Validators.maxLength(15)]),
      passportNumber: new FormControl(''),
      address: new FormControl(''),
      gender: new FormControl('',Validators.required),
      dob: new FormControl('',Validators.required),
      procedure: new FormControl(''),
      country: new FormControl(),
      state: new FormControl(),
      city: new FormControl(''),
      org: new FormControl(''),
     // clinic: new FormControl(''),
      identitytype: new FormControl(''),
      identityno: new FormControl(''),
      attendant: new FormControl(''),
      relation: new FormControl(''),
      otherRelation: new FormControl(''),
      attcontact: new FormControl(''),
      attaddress: new FormControl(''),
      attidentitytype: new FormControl(''),
      attidentityno:new FormControl('')

    })
  }
  phoneCodes;
  age;
  ngOnInit() {
    
    this.phoneCodes=this.countries.map(x=>{
      return x.phonecode
    })
   
    // this.showDetails();
    this.getBranch();
    this.route.queryParams.subscribe((params) => {
      this.PID = params['PID'];
      if (this.PID != null && this.PID != undefined && this.PID != '') {
        this.title = 'Edit Patient';
        this.submitButtonTitle = 'Update';
        this.setData(this.PID);
        this.patientDetails=true;
        this.patientDetails2=false;
        this.dataWidth='col-9'

      } else {
        this.patientDetails=false;
        this.patientDetails2=true;
        this.dataWidth='col-6'
        this.getFormFields();
        this.title = 'Add Patient';
        this.submitButtonTitle = 'Submit';
      }
    });

    this.navigateUrl = this.router.url;
    this.navigateUrl  = this.navigateUrl .split('?');
    this.navigateUrl  = this.navigateUrl [0];
    this.routing();
  }
  stateData;
  onCountryChange(event): void {
    
    this.stateData=event
    this.states = State.getStatesOfCountry(JSON.parse(event).isoCode);
    this.selectedCountry = JSON.parse(event);
    this.cities = this.selectedState = this.selectedCity = null;
  }

  onStateChange(event): void {
    this.cities = City.getCitiesOfState(JSON.parse(this.stateData).isoCode, JSON.parse(event).isoCode)
    this.selectedState = JSON.parse(event);
    this.selectedCity = null;

  }

  onCityChange(event): void {
    this.selectedCity = JSON.parse(event)
  }
  routing(){
    if(this.navigateUrl=="/patient/patient-registration"){
      this.routingName= 'Patient'
    }else{
      this.routingName= 'Doctor Appointment'
      this.routingDetails=true
    }
  }
  patientRouting(){
    
    if(this.navigateUrl=="/doctor-appointment/patient-registration"){
      this.router.navigate(['/doctor-appointment'])
    }else{
      this.router.navigate(['/patient/patient-details'])
    }
  }
   getBranch(){
    this.histservice.getPatientDdl().subscribe(data=>{
      this.forms4=(data['result']);

    });
  }
// showDetails(){
//   
//   let checkbox= this.form.get('check').value;
//   if(checkbox){
//     this.parentDetails = true;
//   }
// }
change(event){
let checkbox=this.form.get('check').value;
if(checkbox==true){
  this.parentDetails = true;
  this.form.controls['Guardian'].setValidators(Validators.required)
  this.form.controls['Guardian'].updateValueAndValidity();
  this.form.controls['Relation'].setValidators(Validators.required)
  this.form.controls['Relation'].updateValueAndValidity();

}else{
  this.parentDetails = false;
  this.form.controls['Guardian'].clearValidators();
  this.form.controls['Guardian'].updateValueAndValidity();
  this.form.controls['Relation'].clearValidators();
  this.form.controls['Relation'].updateValueAndValidity();
}
}
change2(event){
  let checkbox2=parseFloat(event.target.value);
  if(checkbox2!=+91){
    this.outSider = true;
    this.form.controls['passportNumber'].setValidators(Validators.required)
    this.form.controls['passportNumber'].updateValueAndValidity();

  }else{
    this.outSider = false;
    this.form.controls['passportNumber'].clearValidators();
    this.form.controls['passportNumber'].updateValueAndValidity();
  }
}
change3(event){

  let checkbox3=parseFloat(event.target.value);
  if(checkbox3!=+91){
    this.outSider2 = true;
    this.form2.controls['passportNumber'].setValidators(Validators.required)
    this.form2.controls['passportNumber'].updateValueAndValidity();
  }else{
    this.outSider2 = false;
    this.form2.controls['passportNumber'].clearValidators();
    this.form2.controls['passportNumber'].updateValueAndValidity();
  }
}
othersEvent(event){
  let relation=parseFloat(event.target.value);
  if(relation==518){
    this.others = true;
    this.form.controls['otherRelation'].setValidators(Validators.required)
    this.form.controls['otherRelation'].updateValueAndValidity();

  }else{
    this.others = false;
    this.form.controls['otherRelation'].clearValidators();
    this.form.controls['otherRelation'].updateValueAndValidity();
  }
}
othersEvent2(event){
  let relation2=parseFloat(event.target.value);
  if(relation2==518){
    this.others2 = true;
    this.form2.controls['otherRelation'].setValidators(Validators.required)
    this.form2.controls['otherRelation'].updateValueAndValidity();

  }else{
    this.others2 = false;
    this.form2.controls['otherRelation'].clearValidators();
    this.form2.controls['otherRelation'].updateValueAndValidity();
  }
}
othersEvent3(){
  let relation3=parseFloat(this.form2.get('otherRelation').value)
  if(relation3==518){
    this.others2 = true;
    this.form2.controls['otherRelation'].setValidators(Validators.required)
    this.form2.controls['otherRelation'].updateValueAndValidity();

  }else{
    this.others2 = false;
    this.form2.controls['otherRelation'].clearValidators();
    this.form2.controls['otherRelation'].updateValueAndValidity();
  }

}

setValidation(){
  // if(this.outSider=true){
  //   this.form.controls['passportNumber'].addValidators.arguments=RequiredValidator

    // if(this.submitted && this.form.controls['passportNumber'].errors ){
    //   'is-invalid';
    // }
    // return class;
  //   switch(0) {
  //     case 'this.submitted && this.form.controls['passportNumber'].errors':
  //         class = 'is-valid';
  //         break;
  //     case 'Pending Setup':
  //         class = 'pending';
  //         break;
  // }
  // return class;
  // }
}
async setData(PID) {

    this.menuData = JSON.parse(localStorage.getItem('clickDataEvent'));

     this.patientService.getpatientEditForm(PID).subscribe((response) => {
      this.forms.push(response['result']);
      this.refferal =response['result'][0].value
      this.code =response['result'][1].value
      let pname =response['result'][2].value
      let email =response['result'][3].value
      let countryCode =response['result'][22].value
      let mobile =response['result'][4].value
      let passportNumber =response['result'][23].value
      let address =response['result'][5].value
      let gender =response['result'][6].value
      let dob =response['result'][7].value
      let procedure =response['result'][8].value
      let country =response['result'][9].value
      let state =response['result'][10].value
      let city =response['result'][11].value
      let org =response['result'][12].value
      let clinic =response['result'][13].value
      let identitytype =response['result'][14].value
      let identityno =response['result'][15].value
      let attendant =response['result'][16].value
      let relation =response['result'][17].value
      let attcontact =response['result'][18].value
      let attaddress =response['result'][19].value
      let attidentitytype =response['result'][20].value
      let attidentityno =response['result'][21].value
      let otherRelation =response['result'][24].value
      if(dob){
        const dateOfBirth = new Date(dob); // Convert the date of birth string to a Date object
        const today = new Date(); // Get the current date
        
        let year = today.getFullYear() - dateOfBirth.getFullYear(); 
        let monthDiff = today.getMonth() - dateOfBirth.getMonth();
        let dayDiff = today.getDate() - dateOfBirth.getDate();
        if (dayDiff < 0) {
          monthDiff--; // Decrement the month difference
          const daysInLastMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
          dayDiff += daysInLastMonth; // Add the days of the last month
      }
      
      if (monthDiff < 0) {
          year--; // Decrement the year
          monthDiff += 12; // Add 12 months to the negative month difference
      }
        this.age=year+'Year(s) '+monthDiff +'Month(s) '+dayDiff+'Day(s)'
      }
      
      this.form2.patchValue({
        refferal:this.refferal,
        code:this.code,
        pname:pname,
        email:email,
        mobile:mobile,
        address:address,
        gender:gender,
        dob:dob,
        procedure:procedure,
        passportNumber:passportNumber,
        countryCode:countryCode,
        country:country,
        state:state,
        city:city,
        org:org,
       // clinic:clinic,
        identitytype:identitytype,
        identityno:identityno,
        attendant:attendant,
        relation:relation,
        otherRelation:otherRelation,
        attcontact:attcontact,
        attaddress:attaddress,
        attidentitytype:attidentitytype,
        attidentityno:attidentityno


      })
    });


   await this.othersEvent3();

  }

  getFormFields() {
    this.menuData = JSON.parse(localStorage.getItem('clickDataEvent'));
    this.patientService.AddPatientForm().subscribe((response) => {
      this.formsFields = response['result'];
      let result = response['result'].filter((x) => x.hide == false);
      this.forms.push(result);
    });
  }

  OnChkChange(event: any, target: any) {
    if(target['target']['id'] == '1') {
      let addFields = this.formsFields.filter((x) => x.hide == true);
      addFields.forEach((x) => {
        if (this.DynamicFormBuilderCom.form.get('check').value == 'true') {
          this.forms[0].push(x);
          this.DynamicFormBuilderCom.form.addControl(
            x.formControlName,
            new FormControl('', Validators.required)
          );
        } else //if (!this.DynamicFormBuilderCom.form.get('check').value)
        {
          this.forms[0].forEach((element, index) => {
            if (element.formControlName == x.formControlName) {
              this.forms[0].splice(index, 1);
            }
          });
          this.DynamicFormBuilderCom.form.removeControl(x.formControlName);
        }
      });
    }


    // if (this.ID == null || this.ID == undefined || this.ID == '') {
    //   if (event == 1) {
    //     this.forms = [];
    //     this.patientService.AddPatientFormAfterCheck().subscribe((data) => {
    //       this.forms.push(data['result']);
    //     });
    //   } else {
    //     this.forms = [];
    //     this.patientService.AddPatientForm().subscribe((data) => {
    //       this.forms.push(data['result']);
    //     });
    //   }
    // }
  }
  disabledButton=false;
  onSubmit(data){
    
    this.submitted = true;
    if(this.form.valid){
    this.showSpinner = true;
    let input={
     // 'Clinic':data.Clinic,
      'pname':data.pname,
      'countryCode':data.countryCode,
      'mobile':data.mobile,
      'passportNumber':data.passportNumber,
      'referredBy':data.referredBy,
      'Guardian':data.Guardian,
      'Relation':data.Relation,
      'otherRelation':data.otherRelation,
      'check':data.check,
       'PID':''
    }
    // input['PID']=this.PID
    this.formData.append('data', JSON.stringify(input));
    this.patientService.AddPatient(input).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.showSpinner = false;

        this.disabledButton=true
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        if (this.navigateUrl   == '/doctor-appointment/patient-registration') {
          this.router.navigate(['/doctor-appointment'])
        }
        else{
          this.router.navigate(['/patient/patient-details']);
        }
            } else if(response.hasOwnProperty('err')){
              this.showSpinner = false;

        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      // this.router.navigateByUrl('/organisation');
    });
  }
  }
  countryData;
  stateData2;
  cityData;
  onSubmit2(data){
    
 
    this.submitted = true;
    if(this.form2.valid){
    this.showSpinner = true;
    // let x=data.country
    // let y=data.state
    // let z=data.city
    try {
      
      this.countryData=JSON.parse(data.country).name
    }
    catch(err) {
      this.countryData=data.country
    }
    try {
      
      this.stateData2=JSON.parse(data.state).name
    }
    catch(err) {
      this.stateData2=data.state
    }
    try {
      
      this.cityData=JSON.parse(data.city).name
    }
    catch(err) {
      this.cityData=data.city
    }
    // if(typeof x=='string'){
    //   this.countryData=data.country
    // }else{
    //   this.countryData=(JSON.parse(data.country)).name
    // }
    // if(typeof y=='string'){
    //   this.stateData2=(JSON.parse(data.state)).name
    // }else{
    //   this.stateData2=data.state
    // }
    // if((JSON.parse(data.country)).name){
    //   this.cityData=(JSON.parse(data.city)).name
    // }else{
    //   this.cityData=data.city
    // }
    let input2={
      'referredBy':data.refferal,
      'code':data.code,
      'pname':data.pname,
      'email':data.email,
      'mobile':data.mobile,
      'countryCode':data.countryCode,
      'passportNumber':data.passportNumber,
      'address':data.address,
      'gender':data.gender,
      'dob':data.dob,
      'procedure':data.procedure,
      'country':this.countryData,
      'state':this.stateData2,
      'city':this.cityData,
      'org':data.org,
     // 'clinic':data.clinic,
      'identitytype':data.identitytype,
      'identityno':data.identityno,
      'attendant':data.attendant,
      'relation':data.relation,
      'otherRelation':data.otherRelation,
      'attcontact':data.attcontact,
      'attaddress':data.attaddress,
      'attidentitytype':data.attidentitytype,
      'attidentityno':data.attidentityno,
       'PID':''
    }
    input2['PID'] = this.PID;
    // this.formData2.append('data', JSON.stringify(input2));

    if (this.PID != null && this.PID != undefined && this.PID != '') {
      input2['PID'] = this.PID;

      this.patientService.AddPatient(input2).subscribe((response) => {
        if (response.hasOwnProperty('msg')) {
          this.toast.success({
            detail: 'Success',
            summary: response['msg'],
            duration: ApiService.PopupTimeout,
          });
          // if (this.navigateUrl   == '/doctor-appointment/patient-registration') {
          //   this.router.navigate(['/doctor-appointment'])
          // }
          // else{
            this.router.navigate(['/patient/patient-details']);
          // }
        } else if (response.hasOwnProperty('err')) {
          this.toast.error({
            detail: 'Error Message',
            summary: response['err'],
            duration: ApiService.PopupTimeout,
          });
        }
      });
    }
  }
  }

  // SubmitData(data: any) {
  //   if (this.PID != null && this.PID != undefined && this.PID != '') {
  //     data['PID'] = this.PID;

  //     this.patientService.AddPatient(data).subscribe((response) => {
  //       if (response.hasOwnProperty('msg')) {
  //         this.toast.success({
  //           detail: 'Success',
  //           summary: response['msg'],
  //           duration: ApiService.PopupTimeout,
  //         });
          // if (this.navigateUrl   == '/doctor-appointment/patient-registration') {
          //   this.router.navigate(['/doctor-appointment'])
          // }
          // else{
          //   this.router.navigate(['/patient/patient-details']);
          // }
  //       } else if (response.hasOwnProperty('err')) {
  //         this.toast.error({
  //           detail: 'Error Message',
  //           summary: response['err'],
  //           duration: ApiService.PopupTimeout,
  //         });
  //       }
  //     });
  //   } else {
  //     this.patientService.AddPatient(data).subscribe((response) => {
  //       if (response.hasOwnProperty('msg')) {
  //         this.toast.success({
  //           detail: 'Success',
  //           summary: response['msg'],
  //           duration: ApiService.PopupTimeout,
  //         });
  //         if (this.navigateUrl   == '/doctor-appointment/patient-registration') {
  //           this.router.navigate(['/doctor-appointment'])
  //         }
  //         else{
  //           this.router.navigate(['/patient/patient-details']);
  //         }
  //       } else if (response.hasOwnProperty('err')) {
  //         this.toast.error({
  //           detail: 'Error Message',
  //           summary: response['err'],
  //           duration: ApiService.PopupTimeout,
  //         });
  //       }
  //     });
  //   }
  // }
}
