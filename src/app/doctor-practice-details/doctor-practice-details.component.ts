import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-doctor-practice-details',
  templateUrl: './doctor-practice-details.component.html',
  styleUrls: ['./doctor-practice-details.component.scss']
})
export class DoctorPracticeDetailsComponent implements OnInit {
  public forms: any[] = [];
  submitButtonTitle = 'Submit';
  myFiles: any[] = [];
  formData =  new FormData();
  id: any;
  DoctorID: any;
  routingId: any;
  routingName: string;
  routingDetails= false;


  constructor(private doctorService: DoctorService,
    private route: ActivatedRoute,
    private router: Router,
    private toast: NgToastService,) { }

  ngOnInit(): void {
    // 
    this.route.queryParams.subscribe(params => {
      this.id = params['ID'];
      if (params['ID'] != null && params['ID'] != undefined && params['ID'] != "") {
        this.id = params['ID'];
      }
    });
    this.routingId=this.router.url
    this.routingId=this.routingId.split("?")
    this.routingId=this.routingId['0']
    this.getFields();
    this.routing();
  }
  routing(){
    if(this.routingId=="/master/doctor-practice-details"){
      this.routingName= 'Doctor'
    }else{
      this.routingName= 'Doctor Appointment'
      this.routingDetails=true
    }
  }
  doctorPractice(){
    // 
    if(this.routingId=="/master/doctor-practice-details"){
      this.router.navigate(['/master/doctor-details'])
    }else{
      this.router.navigate(['/doctor/doctor-appointment-dashboard'])
    }
  }


  getFields() {
    this.doctorService.getDoctorPracticeForm(this.id).subscribe(data => {
      this.forms.push(data['result']);
    });
  }

  onFileChange(event: any) {
    if (event.target.files) {
      let fileFormate = '';
      let fileformat = ['csv', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'gif', 'png'];
      for (var i = 0; i < event.target.files.length; i++) {
        // fileFormate = event.target.files[i].name.split('.')[1];
        let lastIndex = event.target.files[i].name.lastIndexOf('.');
        fileFormate = event.target.files[i].name.substring((lastIndex + 1), event.target.files[i].name.length);
        if (fileformat.includes(fileFormate)) {
          this.myFiles.push(<File>(event.target as HTMLInputElement).files[i]);
        }
      }
    }
  }

  // onFileChange(event: any) {
  //   let fileFormate = '';
  //   let fileformat = ['csv', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'gif'];
  //   for (var i = 0; i < event.target.files.length; i++) {
  //     fileFormate = event.target.files[i].name.split('.')[1];
  //     if (fileformat.includes(fileFormate)) {
  //       this.myFiles.push(<File>(event.target as HTMLInputElement).files[i]);
  //     }
  //   }
  // }

  SubmitData(data) {
    this.id = 71;
    if (this.id) {
      let obj = {
        //  data,
        'data2':data,
        'OrganisationName': data.OrganisationName,
        'clinicname': data.clinicname,
        'Address': data.Address,
        'Pincode': data.Pincode,
        'country': data.country,
        'state': data.state,
        'city': data.city,
        'LandLine': data.LandLine,
        'Mobile1': data.Mobile1,
        'Mobile2': data.Mobile2,
        'cliniccponsultfee': data.cliniccponsultfee,
        'cliniccponsultfeeusd': data.cliniccponsultfeeusd,
        'onlineAvailability': data.onlineAvailability,
        'slots_Sunday': data.slots_Sunday,
        // ' slots_Monday': data. onlineAvailability,

        'slots_Monday': data.slots_Monday,
        'slots_Tuesday': data.slots_Tuesday,
        'slots_Wednesday': data.slots_Wednesday,
        'slots_Thursday': data.slots_Thursday,
        'slots_Friday': data.slots_Friday,
        'slots_Saturday': data.slots_Saturday,

        'onlinefeeinr': data.onlinefeeinr,
        'onlinefeeusd': data.onlinefeeusd,
        'digitalSign': data.digitalSign,
        'DoctorID': ''
      }
      obj['DoctorID'] = this.id
      this.DoctorID = this.id
      console.log(this.id);
      // doctor id for prectice details
      // this.formData.append("DoctorID",this.DoctorID );
      this.formData.append("data", JSON.stringify(obj));
      // this.formData.append("data", JSON.stringify(data));

      for (var i = 0; i < this.myFiles.length; i++) {
        this.formData.append("files[]", this.myFiles[i], this.myFiles[i].name);
      }
      console.log(this.formData)
      this.doctorService.submitPracticeData(this.formData).subscribe((response) => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
          this.router.navigate(['/admin/admin-details/doctor-details'])
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
      });
    } else {
      this.toast.error({detail:"Error Message",summary:'Incorrect Route',duration:ApiService.PopupTimeout});
    }
  }
}

