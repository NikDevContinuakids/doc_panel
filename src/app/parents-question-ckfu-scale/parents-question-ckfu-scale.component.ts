import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-parents-question-ckfu-scale',
  templateUrl: './parents-question-ckfu-scale.component.html',
  styleUrls: ['./parents-question-ckfu-scale.component.scss']
})
export class ParentsQuestionCkfuScaleComponent implements OnInit {
  public form:FormGroup
  appointmentId;
PID;
showckfu;
public columnData:any[]=[]
  public rowData:any[]=[]
  constructor(private route:ActivatedRoute, private histservice:historyService,private toast:NgToastService) {
    this.form=new FormGroup({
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
      question22: new FormControl(''),
      question23: new FormControl(''),
      question24: new FormControl(''),
      question25: new FormControl(''),
      question26: new FormControl(''),
      question27: new FormControl(''),
      question28: new FormControl(''),
      question29: new FormControl(''),
      question30: new FormControl(''),
      question31: new FormControl(''),
      question32: new FormControl(''),
      question33: new FormControl(''),
      question34: new FormControl(''),
      question35: new FormControl(''),
      question36: new FormControl(''),
      question37: new FormControl(''),
      question38: new FormControl(''),
      question39: new FormControl(''),
      question40: new FormControl(''),
      question41: new FormControl(''),
      question42: new FormControl(''),
      question43: new FormControl(''),
      question44: new FormControl(''),
    });
   }
   showData;
   score;
  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
      this.route.queryParams.subscribe(params => {
        this.PID = JSON.parse(localStorage.getItem('patientPid'));
      });
      if(this.showData){
        this.showckfu=false
         this.viewData()
      }
      else{
        this.showckfu=true
      }
  }
  SubmitData(data){
    debugger;
    let x=this.form.value
    this.countYesAnswers(x)
    console.log(this.oneCount)
    console.log(this.twoCount)
    console.log(this.threeCount)
    console.log(this.fourCount)
    data['Score'] = this.totalcount
    data['pid'] = this.PID;
   data['Aid'] = this.appointmentId;
    this.histservice.submitCKFU(data).subscribe(x=>{
      if(x.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:x['msg'],duration:ApiService.PopupTimeout});
        document.getElementById('closebuttonl').click();

      } else if(x.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:x['err'],duration:ApiService.PopupTimeout});
      }   
      this.oneCount =0
      this.twoCount =0
      this.threeCount =0
      this.fourCount =0
    });
  }
  viewData(){
    debugger;
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewCKFollowUp(obj).subscribe((response)=>{
      if(response.hasOwnProperty('result')){
this.score=response['result']['Score']
      }
    
    })
  }

  oneCount=0;
  twoCount=0;
  threeCount=0;
  fourCount=0;
  totalcount
  countYesAnswers(datas) {
    for (const key in datas) {
      if (datas.hasOwnProperty(key) && datas[key] !== "") {
        datas[key] = parseFloat(datas[key]);
      }
    }
    debugger;
    // Loop through questions 1 to 34 and count "Yes" answers
    for (let i = 1; i <= 44; i++) {
      const questionKey = 'question' + i;
      if (datas[questionKey] === 1) {
        this.oneCount++;
      }
      if (datas[questionKey] === 2) {
        this.twoCount++;
      }
      if (datas[questionKey] === 3) {
        this.threeCount++;
      }
      if (datas[questionKey] === 4) {
        this.fourCount++;
      }
    }
     this.totalcount =  this.oneCount * 1 + this.twoCount * 2 +  this.threeCount * 3 + this.fourCount *4;

  }

}
