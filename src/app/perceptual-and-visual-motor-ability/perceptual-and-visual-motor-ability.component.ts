import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-perceptual-and-visual-motor-ability',
  templateUrl: './perceptual-and-visual-motor-ability.component.html',
  styleUrls: ['./perceptual-and-visual-motor-ability.component.scss'],
})
export class PerceptualAndVisualMotorAbilityComponent implements OnInit {
  public form: FormGroup;
  ID: string;
  PID: string;
  appointmentId;
  visitId;
  public columnData:any[]=[]
  public rowData:any[]=[]
  showData;
  perceptualProfile=true
  title: string;
  submitButtonTitle: string;
  constructor(
    private fb: FormBuilder,
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService
  ) {
    this.form = this.fb.group({
      VisualDiscrimination: new FormControl(''),
      VisualDiscriminationComments: new FormControl(''),
      VisualMemoryTest: new FormControl(''),
      VisualMemoryTestComments: new FormControl(''),
      AuditoryMemorytest: new FormControl(''),
      AuditoryMemorytestComments: new FormControl(''),
      Attention: new FormControl(''),
      AttentionComments: new FormControl(''),
      DoubleNumberCancellation: new FormControl(''),
      DoubleNumberCancellationComments: new FormControl(''),
      Language: new FormControl(''),
      LanguageComments: new FormControl(''),
      Reading: new FormControl(''),
      ReadingComments: new FormControl(''),
      Comprehension: new FormControl(''),
      ComprehensionComments: new FormControl(''),
      Spelling: new FormControl(''),
      SpellingComments: new FormControl(''),
      WritingAndCopying: new FormControl(''),
      WritingAndCopyingComments: new FormControl(''),
      WritingSkills: new FormControl(''),
      WritingSkillsComments: new FormControl(''),
      ExpressiveWriting: new FormControl(''),
      ExpressiveWritingComments: new FormControl(''),
      Copying: new FormControl(''),
      CopyingComments: new FormControl(''),
      Arithmetic: new FormControl(''),
      ArithmeticComments: new FormControl(''),
    });
  }

  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe((params) => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
    });
    if(this.showData){
      this.perceptualProfile=false
       this.viewData()
    }
    else{
      this.perceptualProfile=true
    }
  }

  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewPerceptualAndVisualMotorAbilityForm(obj).subscribe((data)=>{
      this.columnData=Object.keys(data['result'][0])
      this.columnData.splice(0,1)
      this.rowData=data['result']
    })
  }

  SubmitData(data) {
    ;
    if (this.PID != null && this.PID != undefined && this.PID != '') {
      data['PID'] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId == undefined ? '' : this.visitId;
      this.histservice
        .submitPerceptualAndVisualMotorAbilityForm(data)
        .subscribe((response) => {
          if (response.hasOwnProperty('msg')) {
            this.toast.success({
              detail: 'Success',
              summary: response['msg'],
              duration: ApiService.PopupTimeout,
            });
          } else if (response.hasOwnProperty('err')) {
            this.toast.error({
              detail: 'Error Message',
              summary: response['err'],
              duration: ApiService.PopupTimeout,
            });
          }
          document.getElementById('closebuttonl').click();
        });
    } else {
      if (this.PID != null && this.PID != undefined && this.PID != '') {
        data['PID'] = this.PID;
      } else {
        data['PID'] = '1';
      }
      this.histservice
        .submitPerceptualAndVisualMotorAbilityForm(data)
        .subscribe((response) => {
          if (response.hasOwnProperty('msg')) {
            this.toast.success({
              detail: 'Success',
              summary: response['msg'],
              duration: ApiService.PopupTimeout,
            });
          } else if (response.hasOwnProperty('err')) {
            this.toast.error({
              detail: 'Error Message',
              summary: response['err'],
              duration: ApiService.PopupTimeout,
            });
          }
          document.getElementById('closebuttonl').click();
        });
    }
  }
}
