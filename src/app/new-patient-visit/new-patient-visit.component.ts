import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-new-patient-visit',
  templateUrl: './new-patient-visit.component.html',
  styleUrls: ['./new-patient-visit.component.scss']
})
export class NewPatientVisitComponent implements OnInit {
current_time = new Date().toLocaleTimeString();
 public form:FormGroup;
 submitted=false;
  maxTime: any;
   
   now = new Date();
  maxDate: any;
   
  constructor(private fb:FormBuilder,private toast:NgToastService,private histservice: historyService) {
    this.form=this.fb.group({
      doctorName : new FormControl('', Validators.required),
      // branch : new FormControl('', Validators.required),
      // room : new FormControl(''),
      // countryCode : new FormControl(99),
      // mobileNumber : new FormControl(''),
      patientName : new FormControl('', Validators.required),
      procedure : new FormControl('', Validators.required),
      date : new FormControl('', Validators.required),
      time : new FormControl('', Validators.required),
      duration : new FormControl('', Validators.required),
      remote : new FormControl(''),
      notify : new FormControl('')
    })
   }

  ngOnInit(): void {
    this.getData();
this.currentTime();
  }
  currentTime(): string {
    const now = new Date();
    const current_time = now.getHours() + ':' + now.getMinutes();
    return current_time;
  }

  mainData:any;
  mainData2:any;
  mainData3:any;
  mainData4:any;
  Data:any;
  getData(){
    this.histservice.getAppointDdl().subscribe(response=>{
      
      this.Data = response['result'][0];
      this.mainData = response['result'][0]['Patient'];
      this.maxDate=this.Data['CurDate']
      // this.mainData2 = response['result'][0]['PhoneCode'];
      this.mainData3 = response['result'][0]['Services'];
      this.mainData4 = response['result'][0]['getTherapists'];
      this.maxTime =this.Data['CurTime']
      this.form.patchValue({
        // duration:this.Data['Duration'],
        time:this.Data['CurTime'],
        date:this.Data['CurDate']
      });
    });
  }

  submitData(data){
    this.submitted=true;
    if(this.form.valid){
    let input={
      doctorName:data.doctorName,
      countryCode:data.countryCode,
      patientName:data.patientName,
      procedure:data.procedure,
      date:data.date,
      time:data.time,
      duration:data.duration,
      remote:data.remote,
      notify:data.notify,
    }
    this.histservice.submitNewPatientVisit(input).subscribe(response=>{
       if (response.msg) {
      this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
    } else {
      this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
    }
    });
  }
  }


}
