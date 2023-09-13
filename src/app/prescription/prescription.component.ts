import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-prescription',
  templateUrl: './prescription.component.html',
  styleUrls: ['./prescription.component.scss']
})
export class PrescriptionComponent implements OnInit {
  public forms: any[] = []
  public forms2: any[] = []
  public form: FormGroup;
  public formComment: FormGroup;

  submitButtonTitle: string;
  constructor(private fb: FormBuilder, private histservice: historyService, private router:Router,    private toast: NgToastService,
   
    ) {
  this.form = this.fb.group({
    prescription: this.fb.array([this.showItem()])
  });
  this.formComment = this.fb.group({
    commentText: new FormControl('')
  });
}
prescription(): FormArray {
  return this.form.get("prescription") as FormArray
}
PID;
AID;
  ngOnInit(): void {
    this.AID = localStorage.getItem('appointmentId');
    this.PID=localStorage.getItem('patientPid')
    this.submitButtonTitle ="Submit";
    this.formField();
    this.setData()
  }
// formField(){

//   this.histservice.AddPrescriptionForm().subscribe(data =>{
//     if (data.hasOwnProperty('result')) {
//       this.forms = [];
//       this.forms.push(data['result']);
//     } else if (data.hasOwnProperty('err')) {

//     }
//   })
// //  this.forms.push([
// //       // {
// //       //   "type":"row",
// //       //   "name":"",
// //       //   "formControlName":"",
// //       //   "label": "",
// //       //   "align": "1h",
// //       //   "value": "",
// //       //   "className": "",
// //       //   "childControl": [
// //           {
// //             "type": "text",
// //             "name": "medication",
// //             "formControlName": "medication",
// //             "className": "col-sm-12",
// //             "label": "Name of Medication",
// //             "align": null,
// //           },
// //           {
// //             "type": "dropdown",
// //             "name": "type",
// //             "formControlName": "type",
// //             "className": "col-sm-12",
// //             "label": "Type",
// //             "align": null,
// //             "options": [
// //               {label:'Tablet', key : 1},
// //               {label:'Syp', key : 2},
// //               {label:'Susp', key : 3},
// //               {label:'Capsule', key : 4},
// //               {label:'Ointment', key : 5},
// //               {label:'Drops', key : 6},
// //               {label:'Respule', key : 7},
// //               {label:'Injection', key : 8}
// //             ]
// //           },
// //           {
// //             "type": "dropdown",
// //             "name": "route",
// //             "formControlName": "route",
// //             "className": "col-sm-12",
// //             "label": "Route",
// //             "align": null,
// //             "options": [
// //               {label:'Oral', key : 9},
// //               {label:'Perirectal', key : 10},
// //               {label:'Inhalation', key : 11},
// //               {label:'Capsule', key : 12},
// //               {label:'Intranasal', key : 13},
// //               {label:'Local  Application', key : 14},
// //               {label:'Intravenous/Intramuscular/Subcutaneous', key : 15},
// //             ]
// //           },
// //           {
// //             "type": "dropdown",
// //             "name": "times",
// //             "formControlName": "times",
// //             "className": "col-sm-12",
// //             "label": "Times a day",
// //             "align": null,
// //             "options": [
// //               {label:'Once', key : 16},
// //               {label:'Twice/12Hrly', key : 17},
// //               {label:'Thrice/8Hrly', key : 18},
// //               {label:'Quarterly/6Hrly', key : 19},
// //               {label:'SOS-as & when required', key : 20},
// //             ]
// //           },
// //           {
// //             "type": "dropdown",
// //             "name": "duration",
// //             "formControlName": "duration",
// //             "className": "col-sm-12",
// //             "label": "Duration",
// //             "align": null,
// //             "options": [
// //               {label:'1', key : 101},
// //               {label:'2', key : 102},
// //               {label:'3', key : 103},
// //               {label:'4', key : 104},
// //               {label:'5', key : 105},
// //               {label:'6', key : 106},
// //               {label:'7', key : 107},
// //               {label:'8', key : 108},
// //               {label:'9', key : 109},
// //               {label:'10', key : 110},
// //               {label:'11', key : 111},
// //               {label:'12', key : 112},
// //               {label:'13', key : 113},
// //               {label:'14', key : 114},
// //               {label:'15', key : 115},
// //               {label:'16', key : 116},
// //               {label:'17', key : 117},
// //               {label:'18', key : 118},
// //               {label:'19', key : 119},
// //               {label:'20', key : 120},
// //               {label:'21', key : 121},
// //               {label:'22', key : 122},
// //               {label:'23', key : 123},
// //               {label:'24', key : 124},
// //               {label:'25', key : 125},
// //               {label:'26', key : 126},
// //               {label:'27', key : 127},
// //               {label:'28', key : 128},
// //               {label:'29', key : 129},
// //               {label:'30', key : 130},
// //               {label:'31', key : 131},
// //             ]
// //           },
// //           {
// //             "type": "text",
// //             "name": "dosage",
// //             "formControlName": "dosage",
// //             "className": "col-sm-12",
// //             "label": "Dosage",
// //             "align": null,
// //           },
// //           {
// //             "type": "text",
// //             "name": "comments",
// //             "formControlName": "comments",
// //             "className": "col-sm-12",
// //             "label": "Comments",
// //             "align": null,
// //           },
// //     ])
// }

private showItem(): FormGroup {
  return new FormGroup({
    'medication': new FormControl(''),
    'type': new FormControl(''),
    'route': new FormControl(''),
    'times': new FormControl(''),
    'duration': new FormControl(''),
    'dosage': new FormControl(''),
    'comments': new FormControl('')
  })
}

addForm() {
  this.prescription().push(this.showItem());
}
removeForm(i: number) {
  const prescription = this.prescription();

  if (prescription.length > 1) {
    this.prescription().removeAt(i);

  }
  // this.medicineDetails().removeAt(i);
}


formField() {
  this.forms2 = [{
      "type": [
        { 'label': 'Tablet', 'key': "Tablet" },
        { 'label': 'Syp', 'key': 'Syp' },
        { 'label': 'Susp', 'key': 'Susp' },
        { 'label': 'Capsule','key': 'Capsule' },
        { 'label': 'Ointment','key': 'Ointment' },
        { 'label': 'Drops', 'key': 'Drops' },
        { 'label': 'Respule', 'key': 'Respule' },
        { 'label': 'Injection', 'key': 'Injection' }
      ],


      "route": [
        { 'label': 'Oral', 'key': 'Oral' },
        { 'label': 'Perirectal', 'key': 'Perirectal' },
        { 'label': 'Inhalation', 'key': 'Inhalation' },
        { 'label': 'Capsule', 'key': 'Capsule' },
        { 'label': 'Intranasal', 'key': 'Intranasal' },
        { 'label': 'Local  Application', 'key': 'Local  Application' },
        { 'label': 'Intravenous/Intramuscular/Subcutaneous', 'key': 'Intravenous/Intramuscular/Subcutaneous' },
      ],

      "times": [
        { 'label': 'Once', 'key': 'Once' },
        { 'label': 'Twice/12Hrly', 'key': 'Twice/12Hrly' },
        { 'label': 'Thrice/8Hrly', 'key': 'Thrice/8Hrly' },
        { 'label': 'Quarterly/6Hrly', 'key': 'Quarterly/6Hrly' },
        { 'label': 'SOS-as & when required', 'key': 'SOS-as & when required' },
      ],
      "duration": [
        { 'label': '1', 'key': '1' },
        { 'label': '2', 'key': '2' },
        { 'label': '3', 'key': '3' },
        { 'label': '4', 'key': '4' },
        { 'label': '5', 'key': '5' },
        { 'label': '6', 'key': '6' },
        { 'label': '7', 'key': '7' },
        { 'label': '8', 'key': '8' },
        { 'label': '9', 'key': '9' },
        { 'label': '10', 'key': '10' },
        { 'label': '11', 'key': '11' },
        { 'label': '12', 'key': '12' },
        { 'label': '13', 'key': '13' },
        { 'label': '14', 'key': '14' },
        { 'label': '15', 'key': '15' },
        { 'label': '16', 'key': '16' },
        { 'label': '17', 'key': '17' },
        { 'label': '18', 'key': '18' },
        { 'label': '19', 'key': '19' },
        { 'label': '20', 'key': '20' },
        { 'label': '21', 'key': '21' },
        { 'label': '22', 'key': '22' },
        { 'label': '23', 'key': '23' },
        { 'label': '24', 'key': '24' },
        { 'label': '25', 'key': '25' },
        { 'label': '26', 'key': '26' },
        { 'label': '27', 'key': '27' },
        { 'label': '28', 'key': '28' },
        { 'label': '29', 'key': '29' },
        { 'label': '30', 'key': '30' },
        { 'label': '31', 'key': '31' },
      ]
    }

  ]

}
viewPrescription(){
  // this.router.navigate(['doctor-appointment/view-prescription'],{queryParams:{ID:this.AID,PID:this.PID}})
}
setData(){
  
let obj={}
obj['appointmentId']=this.AID
  this.histservice.editPrescriptionDtl(obj).subscribe(response=>{
let x=response['result']

let j=x.length
for(let i=1;i<j;i++){
  if(!x[i].MP_Prescription){
    this.prescription().push(this.showItem());
  }

}

for(let i=0;i<j;i++){
if(!x[i].MP_Prescription){
  this.prescription().at(i).patchValue({
    medication: x[i].MP_medication,
    type: x[i].MP_type,
    route:x[i].MP_route,
    times:x[i].MP_times,
    duration: x[i].MP_duration,
    dosage: x[i].MP_dosage,
    comments:x[i].MP_comments,
  })
}
 
  if(x[i].MP_Prescription){
    this.formComment.patchValue({
      commentText:x[i].MP_Prescription
    })
  }
 
}

  })
}
submit2(id,data){
  
  let x=this.formComment.value
  let obj={}
obj['prescription']=data.commentText
obj['AID']=this.AID
obj['PID']=this.PID
obj['showData']=id
  this.histservice.submitPrescription2(obj).subscribe(response => {
    if(response.hasOwnProperty('msg')){
      this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
    } else if(response.hasOwnProperty('err')){
      this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
    }     
 
  });
}

submit(submitId,data:any){
  
for(let i=0;i<data.prescription.length;i++){
  data.prescription[i].PID=this.PID
  data.prescription[i].AID=this.AID
  data.prescription[i].showData=submitId
}
let obj={}
obj['prescription']=data.prescription
obj['AID']=this.AID
//  obj['PreDetail']=data
  // data['PID']=this.PID
  // data['AID']=this.AID
// let data2=data

  this.histservice.submitPrescription(obj).subscribe(response => {
    if(response.hasOwnProperty('msg')){
      this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
    } else if(response.hasOwnProperty('err')){
      this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
    }     
 
  });
  
}
}


