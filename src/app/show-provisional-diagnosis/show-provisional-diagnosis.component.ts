import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-show-provisional-diagnosis',
  templateUrl: './show-provisional-diagnosis.component.html',
  styleUrls: ['./show-provisional-diagnosis.component.scss']
})
export class ShowProvisionalDiagnosisComponent implements OnInit {
  form: any[] = [];
  id: any;
  PID: any;
  constructor(private route:ActivatedRoute,private patientService: PatientService) { }

  ngOnInit(): void {
   
    // this.PID = JSON.parse(localStorage.getItem('patientPid'));
      this.route.queryParams.subscribe(params=>{
        this.PID=params['PID']
      })
    this.getAllDiagnosis();
  }
  getAllDiagnosis(){
    ;
    let obj={}
    obj['PID']=this.PID
     this.patientService.patientProvisionalDiagnosis(obj).subscribe(response => {
           this.form = response['result'];
         });
  }

}
