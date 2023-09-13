import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { PatientregistrationService } from '../common/services/patient-registration.service';

@Component({
  selector: 'app-doctor-profile',
  templateUrl: './doctor-profile.component.html',
  styleUrls: ['./doctor-profile.component.scss']
})
export class DoctorProfileComponent implements OnInit {
  public form:FormGroup
  public forms:any[]=[];
  ProfilePic;
  API_URL

  @ViewChild('closebutton') closebutton;
  memberID: any;
  fullName: any;
  speciality: any;
  minDate:any=(new Date()).toISOString().substring(0,16);
  constructor(private fb:FormBuilder,
     private doctorservice:DoctorService,
     private toast: NgToastService,
     private patientService: PatientregistrationService,
     private router: Router,
     ) {

    this.form=this.fb.group({
      fromDate:new FormControl(''),
      toDate:new FormControl('')
    })

   }

      ngOnInit(): void {
        this.API_URL=ApiService.API_URL
        this.getData();
      }

      doctorId;
      outDate;
      getData(){
        this.doctorservice.getDoctorProfile().subscribe(data=>{
          this.forms.push(data['result'])
           this.memberID=data['result'][0].MemberId;
           this.outDate = data['result'][0].OutDate;
           this.doctorId = data['result'][0]['ID'];
          // this.Id=data['result'][0].ID
          this.fullName = data['result'][0].Name
          // let  mobile = data['result'][0].Phone
          // let  email = data['result'][0].Email
          this.speciality = data['result'][0].speciality
          this.ProfilePic = data['result'][0].ProfilePic
          // let  medicalDegree = data['result'][0].Degree
          // let  councilRegistration = data['result'][0].Registration
          // let  practicingSince = data['result'][0].PracticingSince
          // let  medicalExpertise = data['result'][0].MedicalExpertise
          // let  awardsRecognition = data['result'][0].AwardRecognitions
          // let  language = data['result'][0].Languages
          // let  hospitalAffiliation = data['result'][0].HospitalAffiliation
          // this.forms.patchValue({
          //   fullName:fullName,
          //   mobile:mobile,
          //   email:email,
          //   speciality:speciality,
          //   medicalDegree:medicalDegree,
          //   councilRegistration:councilRegistration,
          //   practicingSince:practicingSince,
          //   medicalExpertise:medicalExpertise,
          //   awardsRecognition:awardsRecognition,
          //   language:language,
          //   hospitalAffiliation:hospitalAffiliation,
          //   memberID:memberID
          // })
        })
      }



      saveDoctorAvailability(data){
       // document.getElementById('closebutton').click();
        let input2={
          'doctorId':this.doctorId,
          'fromDate':data.fromDate,
          'toDate':data.toDate,
        }

        this.patientService.doctorOutOffice(input2).subscribe((response) => {
          if (response.hasOwnProperty('msg')) {
            this.toast.success({
              detail: 'Success',
              summary: response['msg'],
              duration: ApiService.PopupTimeout,
            });
             this.getData();
          } else if (response.hasOwnProperty('err')) {
            this.toast.error({
              detail: 'Error Message',
              summary: response['err'],
              duration: ApiService.PopupTimeout,
            });
          }
        });

       this.closePoup();
      }

      closePoup() {
        if (this.closebutton) {
          this.closebutton.nativeElement.click();
        }
      }

}
