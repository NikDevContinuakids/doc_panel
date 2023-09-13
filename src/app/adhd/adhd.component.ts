import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';
import { PatientAssessmentsComponent } from '../patient-assessments/patient-assessments.component';

@Component({
  selector: 'app-adhd',
  templateUrl: './adhd.component.html',
  styleUrls: ['./adhd.component.scss']
})
export class AdhdComponent implements OnInit {
  form:FormGroup
  constructor(private fb: FormBuilder,private patientAssessment:PatientAssessmentsComponent, private histservice: historyService, private route:ActivatedRoute,    private toast: NgToastService,) { 
    this.form=this.fb.group({
      question1: new FormControl(''),
      question2: new FormControl(''),
      question3: new FormControl(''),
      question4: new FormControl(''),
      question5: new FormControl(''),
      question6: new FormControl(''),
      question7: new FormControl(''),
      question8: new FormControl(''),
      question9: new FormControl(''),
      question10: new FormControl(''),
      question11: new FormControl(''),
      question12: new FormControl(''),
      question13: new FormControl(''),
      question14: new FormControl(''),
      question15: new FormControl(''),
      question16: new FormControl(''),
      question17: new FormControl(''),
      question18: new FormControl(''),
      question19: new FormControl(''),
      question20: new FormControl(''),
      question21: new FormControl(''),
    });
  }
AID;
PID;
ID;
showData;
showADHD
  columnData:any[]=[];
  rowData:any[]=[]
  ngOnInit(): void {
    debugger;
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.AID = localStorage.getItem('appointmentId');
    if(this.showData && this.showData!='1'){
      this.AID=this.showData
    }
    this.PID=localStorage.getItem('patientPid')
    if(this.showData=='1'){
      this.showADHD=false
      this.viewData()
     
   }else{
    this.editData()
    this.showADHD=true

   }
  }
  editData(){
    let obj={}
    obj['PID']=this.PID
    obj['AID']=this.AID
    this.histservice.editCKADHDScreening(obj).subscribe(response=>{
      debugger;
      if(response['result'].length>0){
        let x=response['result'][0]
        this.ID=x['ID']
        this.form.patchValue({
          question1:x['mistakesinschoolwork'],
          question2:x['playactivities'],
          question3:x['spokentodirectly'],
          question4:x['failstofinishschool'],
          question5:x['difficulttoorganize'],
          question6:x['reluctantlyengages'],
          question7:x['losethings'],
          question8:x['distractedbyextraneous'],
          question9:x['dailyactivities'],
          question10:x['maintainalertness'],
          question11:x['squirmsinseat'],
          question12:x['seatinclassroom'],
          question13:x['climbsexcessively'],
          question14:x['leisureactivities'],
          question15:x['drivenbyamotor'],
          question16:x['Talksexcessively'],
          question17:x['answersbefore'],
          question18:x['difficulttosit'],
          question19:x['symptomspresent'],
          question20:x['symptomsleading'],
          question21:x['symptomsaffecting'],
          
        })
      }
    })
  }
  apidata;
  a19;
  b1018;
  c1921;
  A;
  B;
  C;
  finalData;
  showViewData
  modifiedData = [];
  viewData(){
    debugger;
      let obj={}
      obj['pid']=this.PID
      this.histservice.viewCKADHDScreening(obj).subscribe((response)=>{
       if(response['result'].length>0){
        this.showViewData=true
        
        this.rowData=response['result']
        debugger;
        this.rowData.forEach(x=>{
          if((x['A19']>6 && x['B1018']>6 && x['C1921']>2) || (x['A19']>6 && x['C1921']>2) ||(x['B1018']>6 && x['C1921']>2)){
            x['Score'] = 'As per the parent reporting and responses to the screening questionnaire the child is at risk of ADHD hence warrants a detail developmental assessment and behavioral observation by a trained professional (Developmental Pediatrician/Pediatric Neurologist/Child Psychiatrist).'
          }
          else{
            x['Score'] = 'As per the parent reporting and responses to the screening questionnaire the child is not at risk of ADHD. Positive Parenting with reinforments to continue.'
          }
        })
         
        this.rowData.forEach(item => {
        const { A19, B1018, C1921, ...rest } = item; // Exclude unwanted properties
        this.modifiedData.push(rest);
        });
        this.columnData=Object.keys(this.modifiedData[0])
        this.columnData.splice(0,1)
        // this.a19 = response['result'][0]['A19']
        // this.b1018 = response['result'][0]['B1018']
        // this.c1921 =response['result'][0]['C1921']
        // if(this.a19>6){
        //   this.A=1;
        // }
        // else{
        //   this.A=0;
        // }
        // if(this.b1018>6){
        //   this.B=1;
        // }
        // else{
        //   this.B=0;
        // }
        // if(this.c1921>2){
        //   this.C=1;
        // }
        // else{
        //   this.C=0;
        // }
    
          if((this.a19>6 && this.b1018>6 && this.c1921>2) || (this.a19>6 && this.c1921>2) ||(this.b1018>6 && this.c1921>2)){
            this.finalData = 'As per the parent reporting and responses to the screening questionnaire the child is at risk of ADHD hence warrants a detail developmental assessment and behavioral observation by a trained professional (Developmental Pediatrician/Pediatric Neurologist/Child Psychiatrist).'
          }
          else{
            this.finalData = 'As per the parent reporting and responses to the screening questionnaire the child is not at risk of ADHD. Positive Parenting with reinforments to continue.'
          }
          // if((this.A == 1 && this.B == 1 && this.C == 1) || (this.A == 1 && this.C == 1) ||(this.B == 1 && this.C == 1)){
          //   this.finalData = 'As per the parent reporting and responses to the screening questionnaire the child is at risk of ADHD hence warrants a detail developmental assessment and behavioral observation by a trained professional (Developmental Pediatrician/Pediatric Neurologist/Child Psychiatrist).'
          // }
          // else{
          //   this.finalData = 'As per the parent reporting and responses to the screening questionnaire the child is not at risk of ADHD. Positive Parenting with reinforments to continue.'
          // }
       }else{
        this.showViewData=false
       }
       
      })
  }
    viewParticular(id:any){
    debugger;
    document.getElementById('closebuttonl').click();
    this.patientAssessment.particularIdValue(id)
    // let obj = {};
    // obj['PID']=this.PID;
    // obj['Aid']=id;
    // this.patientAssessmentservice.getAddPHQAssessmentForm(obj).subscribe(response =>{
      // this.patientAssessment.particularIdValue(response['result'],"PHQ9")
    // })
    
  }
  SubmitData(data){
    debugger;
    let x=this.form.value
    this.countOneToNineAnswers(x);
    this.countTenToEighteenAnswers(x);
    this.countNineteenToTwentyOneAnswers(x);
    let pid = JSON.parse(localStorage.getItem('ckAdhdPatientId') || '{}')
    data['pid'] = pid
    data['often2Count'] = this.often2Count
    data['often2Count2'] = this.often2Count2
    data['often2Count3'] = this.often2Count3
    data['Aid'] = this.AID
    data['pid'] = this.PID
    if(this.ID){
      data['Id']=this.ID
    }
    this.histservice.submitCKADHDScreening(data).subscribe(x=>{
      if(x.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:x['msg'],duration:ApiService.PopupTimeout});
        document.getElementById('closebuttonl').click();
      } else if(x.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:x['err'],duration:ApiService.PopupTimeout});
      }   
      this.often2Count = 0;
      this.often2Count2 = 0;
      this.often2Count3 = 0;
    });
  }

  often2Count: number = 0;
  countOneToNineAnswers(datas) {
    // Loop through questions 1 to 34 and count "Yes" answers
    for (let i = 1; i <= 9; i++) {
      const questionKey = 'question' + i;
      if (datas[questionKey] === 'Often (2)') {
        this.often2Count++;
      }
      if (datas[questionKey] === 'Very Often (3)') {
        this.often2Count++;
      }
    }
  }

  often2Count2: number = 0;
  countTenToEighteenAnswers(datas) {
    // Loop through questions 1 to 34 and count "Yes" answers
    for (let i = 10; i <= 18; i++) {
      const questionKey = 'question' + i;
      if (datas[questionKey] === 'Often (2)') {
        this.often2Count2++;
      }
      if (datas[questionKey] === 'Very Often (3)') {
        this.often2Count2++;
      }
    }
  }

  often2Count3: number = 0;
  countNineteenToTwentyOneAnswers(datas) {
    // Loop through questions 1 to 34 and count "Yes" answers
    for (let i = 19; i <= 21; i++) {
      const questionKey = 'question' + i;
      if (datas[questionKey] === 'Often (2)') {
        this.often2Count3++;
      }
      if (datas[questionKey] === 'Very Often (3)') {
        this.often2Count3++;
      }
    }
  }

}
