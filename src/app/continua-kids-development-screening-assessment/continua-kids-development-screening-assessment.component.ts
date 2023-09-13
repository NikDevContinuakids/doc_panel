import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';
import * as Highcharts from 'highcharts';

@Component({
  selector: 'app-continua-kids-development-screening-assessment',
  templateUrl: './continua-kids-development-screening-assessment.component.html',
  styleUrls: ['./continua-kids-development-screening-assessment.component.scss']
})
export class ContinuaKidsDevelopmentScreeningAssessmentComponent implements OnInit {

  // public form:FormGroup;
  public parentForm: FormGroup;
  public viewForm: FormGroup;
  showGrossMotor = true;
  showFineMotor = false;
  showSelfHelp = false;
  showProblemSolving = false;
  showEmotional = false;
  showReceptiveLanguage = false;
  showExpressiveLanguage = false;
  showSocialSkills = false;
  grossForm: FormGroup;
  fineForm: FormGroup;
  selfForm: FormGroup;
  problemForm: FormGroup;
  emotionalForm: FormGroup;
  receptiveForm: FormGroup;
  expressiveForm: FormGroup;
  socialForm: FormGroup;
  constructor(private router: Router,
    private histservice: historyService,
    private toast: NgToastService,
    private fb: FormBuilder) {
    this.viewForm = this.fb.group({
      apiName: new FormControl('viewGrossMotorForm'),

    })
    this.parentForm = this.fb.group({
      selectForm: new FormControl('GROSS MOTOR'),
    })
    this.grossForm = this.fb.group({
      // 1 to 34 gross motor
      question1: new FormControl(''),
      question2: new FormControl(''),
      question3: new FormControl(''),
      question4: new FormControl(''),
      // question4B:new FormControl(''),
      // question4C:new FormControl(''),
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
      question30: new FormControl(''),
      question31: new FormControl(''),
      question32: new FormControl(''),
      question33: new FormControl(''),
      question34: new FormControl(''),
      question35: new FormControl(''),
      question36: new FormControl(''),



    })
    this.fineForm = this.fb.group({
      question37: new FormControl(''),
      question38: new FormControl(''),
      question39: new FormControl(''),
      question40: new FormControl(''),
      question41: new FormControl(''),
      question42: new FormControl(''),
      question43: new FormControl(''),
      question44: new FormControl(''),
      question45: new FormControl(''),
      question46: new FormControl(''),
      question47: new FormControl(''),
      question48: new FormControl(''),
      question49: new FormControl(''),
      question50: new FormControl(''),
      question51: new FormControl(''),
      question52: new FormControl(''),
      question53: new FormControl(''),
      question54: new FormControl(''),
      question55: new FormControl(''),
      question56: new FormControl(''),
      question57: new FormControl(''),
      question58: new FormControl(''),
      question59: new FormControl(''),
      question60: new FormControl(''),
      question61: new FormControl(''),
      question62: new FormControl(''),
      question63: new FormControl(''),
      question64: new FormControl(''),
      question65: new FormControl(''),
      question66: new FormControl(''),
      question67: new FormControl(''),
      question68: new FormControl(''),
      question69: new FormControl(''),
      question70: new FormControl(''),
      question71: new FormControl(''),
      question72: new FormControl(''),
    });
    this.selfForm = this.fb.group({
      question73: new FormControl(''),
      question74: new FormControl(''),
      question75: new FormControl(''),
      question76: new FormControl(''),
      question77: new FormControl(''),
      question78: new FormControl(''),
      question79: new FormControl(''),
      question80: new FormControl(''),
      question81: new FormControl(''),
      question82: new FormControl(''),
      question83: new FormControl(''),
      question84: new FormControl(''),
      question85: new FormControl(''),
      question86: new FormControl(''),
      question87: new FormControl(''),
      question88: new FormControl(''),
      question89: new FormControl(''),
      question90: new FormControl(''),
      question91: new FormControl(''),
      question92: new FormControl(''),
      question93: new FormControl(''),
      question94: new FormControl(''),
      question95: new FormControl(''),
      question96: new FormControl(''),
      question97: new FormControl(''),
      question98: new FormControl(''),
      question99: new FormControl(''),
      question100: new FormControl(''),
      question101: new FormControl(''),
      question102: new FormControl(''),
      question103: new FormControl(''),
      question104: new FormControl(''),
      question105: new FormControl(''),
      question106: new FormControl(''),
      question107: new FormControl(''),
      question108: new FormControl(''),
    })
    this.problemForm = this.fb.group({
      question109: new FormControl(''),
      question110: new FormControl(''),
      question111: new FormControl(''),
      question112: new FormControl(''),
      question113: new FormControl(''),
      question114: new FormControl(''),
      question115: new FormControl(''),
      question116: new FormControl(''),
      question117: new FormControl(''),
      question118: new FormControl(''),
      question119: new FormControl(''),
      question120: new FormControl(''),
      question121: new FormControl(''),
      question122: new FormControl(''),
      question123: new FormControl(''),
      question124: new FormControl(''),
      question125: new FormControl(''),
      question126: new FormControl(''),
      question127: new FormControl(''),
      question128: new FormControl(''),
      question129: new FormControl(''),
      question130: new FormControl(''),
      question131: new FormControl(''),
      question132: new FormControl(''),
      question133: new FormControl(''),
      question134: new FormControl(''),
      question135: new FormControl(''),
      question136: new FormControl(''),
      question137: new FormControl(''),
      question138: new FormControl(''),
      question139: new FormControl(''),
      question140: new FormControl(''),
      question141: new FormControl(''),
      question142: new FormControl(''),
      question143: new FormControl(''),
      question144: new FormControl(''),
    })
    this.emotionalForm = this.fb.group({
      question145: new FormControl(''),
      question146: new FormControl(''),
      question147: new FormControl(''),
      question148: new FormControl(''),
      question149: new FormControl(''),
      question150: new FormControl(''),
      question151: new FormControl(''),
      question152: new FormControl(''),
      question153: new FormControl(''),
      question154: new FormControl(''),
      question155: new FormControl(''),
      question156: new FormControl(''),
      question157: new FormControl(''),
      question158: new FormControl(''),
      question159: new FormControl(''),
      question160: new FormControl(''),
      question161: new FormControl(''),
      question162: new FormControl(''),
      question163: new FormControl(''),
      question164: new FormControl(''),
      question165: new FormControl(''),
      question166: new FormControl(''),
      question167: new FormControl(''),
      question168: new FormControl(''),
      question169: new FormControl(''),
      question170: new FormControl(''),
      question171: new FormControl(''),
      question172: new FormControl(''),
      question173: new FormControl(''),
      question174: new FormControl(''),
      question175: new FormControl(''),
      question176: new FormControl(''),
      question177: new FormControl(''),
      question178: new FormControl(''),
      question179: new FormControl(''),
      question180: new FormControl(''),
    })
    this.receptiveForm = this.fb.group({

      question181: new FormControl(''),
      question182: new FormControl(''),
      question183: new FormControl(''),
      question184: new FormControl(''),
      question185: new FormControl(''),
      question186: new FormControl(''),
      question187: new FormControl(''),
      question188: new FormControl(''),
      question189: new FormControl(''),
      question190: new FormControl(''),
      question191: new FormControl(''),
      question192: new FormControl(''),
      question193: new FormControl(''),
      question194: new FormControl(''),
      question195: new FormControl(''),
      question196: new FormControl(''),
      question197: new FormControl(''),
      question198: new FormControl(''),
      question199: new FormControl(''),
      question200: new FormControl(''),
      question201: new FormControl(''),
      question202: new FormControl(''),
      question203: new FormControl(''),
      question204: new FormControl(''),
      question205: new FormControl(''),
      question206: new FormControl(''),
      question207: new FormControl(''),
      question208: new FormControl(''),
      question209: new FormControl(''),
      question210: new FormControl(''),
      question211: new FormControl(''),
      question212: new FormControl(''),
      question213: new FormControl(''),
      question214: new FormControl(''),
      question215: new FormControl(''),
      question216: new FormControl(''),
    })
    this.expressiveForm = this.fb.group({
      question217: new FormControl(''),
      question218: new FormControl(''),
      question219: new FormControl(''),
      question220: new FormControl(''),
      question221: new FormControl(''),
      question222: new FormControl(''),
      question223: new FormControl(''),
      question224: new FormControl(''),
      question225: new FormControl(''),
      question226: new FormControl(''),
      question227: new FormControl(''),
      question228: new FormControl(''),
      question229: new FormControl(''),
      question230: new FormControl(''),
      question231: new FormControl(''),
      question232: new FormControl(''),
      question233: new FormControl(''),
      question234: new FormControl(''),
      question235: new FormControl(''),
      question236: new FormControl(''),
      question237: new FormControl(''),
      question238: new FormControl(''),
      question239: new FormControl(''),
      question240: new FormControl(''),
      question241: new FormControl(''),
      question242: new FormControl(''),

      question243: new FormControl(''),
      question244: new FormControl(''),
      question245: new FormControl(''),
      question246: new FormControl(''),
      question247: new FormControl(''),
      question248: new FormControl(''),
      question249: new FormControl(''),
      question250: new FormControl(''),
      question251: new FormControl(''),
      question252: new FormControl(''),
    })
    this.socialForm = this.fb.group({
      question253: new FormControl(''),
      question254: new FormControl(''),
      question255: new FormControl(''),
      question256: new FormControl(''),
      question257: new FormControl(''),
      question258: new FormControl(''),
      question259: new FormControl(''),
      question260: new FormControl(''),
      question261: new FormControl(''),
      question262: new FormControl(''),
      question263: new FormControl(''),
      question264: new FormControl(''),
      question265: new FormControl(''),
      question266: new FormControl(''),
      question267: new FormControl(''),
      question268: new FormControl(''),
      question269: new FormControl(''),
      question270: new FormControl(''),
      question271: new FormControl(''),
      question272: new FormControl(''),
      question273: new FormControl(''),
      question274: new FormControl(''),
      question275: new FormControl(''),
      question276: new FormControl(''),
      question277: new FormControl(''),
      question278: new FormControl(''),
      question279: new FormControl(''),
      question280: new FormControl(''),
      question281: new FormControl(''),
      question282: new FormControl(''),
      question283: new FormControl(''),
      question284: new FormControl(''),
      question285: new FormControl(''),
      question286: new FormControl(''),
      question287: new FormControl(''),
      question288: new FormControl(''),

    })
  }
  ageMonth;
  PID;
  AID;
  showGross3To6 = false;
  showGross6To9 = false;
  showGross0To3 = false;
  showGross9To12 = false;
  showGross12To18 = false;
  showGross18To24 = false;
  showGross24To30 = false;
  showGross30To36 = false;
  showGross36To42 = false;
  showGross42To48 = false;
  showGross48To54 = false;
  showGross54To60 = false;
  showFine0To3 = false;
  showFine3To6 = false;
  showFine6To9 = false;
  showFine9To12 = false;
  showFine12To18 = false;
  showFine18To24 = false;
  showFine24To30 = false;
  showFine30To36 = false;
  showFine36To42 = false;
  showFine42To48 = false;
  showFine48To54 = false;
  showFine54To60 = false;
  showSelf0To3 = false;
  showSelf3To6 = false;
  showSelf6To9 = false;
  showSelf9To12 = false;
  showSelf12To18 = false;
  showSelf18To24 = false;
  showSelf24To30 = false;
  showSelf30To36 = false;
  showSelf36To42 = false;
  showSelf42To48 = false;
  showSelf48To54 = false;
  showSelf54To60 = false;
  showProblem0To3 = false;
  showProblem3To6 = false;
  showProblem6To9 = false;
  showProblem9To12 = false;
  showProblem12To18 = false;
  showProblem18To24 = false;
  showProblem24To30 = false;
  showProblem30To36 = false;
  showProblem36To42 = false;
  showProblem42To48 = false;
  showProblem48To54 = false;
  showProblem54To60 = false;
  showEmotional0To3 = false;
  showEmotional3To6 = false;
  showEmotional6To9 = false;
  showEmotional9To12 = false;
  showEmotional12To18 = false;
  showEmotional18To24 = false;
  showEmotional24To30 = false;
  showEmotional30To36 = false;
  showEmotional36To42 = false;
  showEmotional42To48 = false;
  showEmotional48To54 = false;
  showEmotional54To60 = false;
  showReceptive0To3 = false;
  showReceptive3To6 = false;
  showReceptive6To9 = false;
  showReceptive9To12 = false;
  showReceptive12To18 = false;
  showReceptive18To24 = false;
  showReceptive24To30 = false;
  showReceptive30To36 = false;
  showReceptive36To42 = false;
  showReceptive42To48 = false;
  showReceptive48To54 = false;
  showReceptive54To60 = false;
  showExpressive0To3 = false;
  showExpressive3To6 = false;
  showExpressive6To9 = false;
  showExpressive9To12 = false;
  showExpressive12To18 = false;
  showExpressive18To24 = false;
  showExpressive24To30 = false;
  showExpressive30To36 = false;
  showExpressive36To42 = false;
  showExpressive42To48 = false;
  showExpressive48To54 = false;
  showExpressive54To60 = false;
  showSocial0To3 = false;
  showSocial3To6 = false;
  showSocial6To9 = false;
  showSocial9To12 = false;
  showSocial12To18 = false;
  showSocial18To24 = false;
  showSocial24To30 = false;
  showSocial30To36 = false;
  showSocial36To42 = false;
  showSocial42To48 = false;
  showSocial48To54 = false;
  showSocial54To60 = false;
  public columnData: any[] = []
  public rowData: any[] = []
  public columnXaxis: any[] = []
  public columnYaxis: any[] = []
  showData;
  showCKDS;
  Highcharts: typeof Highcharts = Highcharts;
  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data: string) => {
      this.showData = data
    })
    this.ageMonth = parseInt(localStorage.getItem('ageMonth'))
    this.PID = localStorage.getItem('patientPid')
    this.AID = localStorage.getItem('appointmentId');
    if (this.showData == '1') {
      this.viewData('viewGrossMotorForm')
      this.showCKDS = false

    } else {
      this.showCKDS = true


    }

  }
  
  viewData(apiName) {
    
    let obj = {}
    this.columnXaxis = [];
  this.columnYaxis = [];
  this.columnData = [];
  this.rowData = [];
    obj['pid'] = this.PID
   this.histservice[apiName](obj).subscribe((data) => {
      
      this.columnData = Object.keys(data['result'][0])
       this.columnData.splice(0, 2)
      this.rowData = Object.values(data['result'][0])
      this.rowData.splice(0, 2)
      for(let i=0;i<this.rowData.length;i+=2){
        if(this.rowData[i]>0 || this.rowData[i+1]>0){
          this.columnYaxis.push(parseInt(this.rowData[i]))
          this.columnXaxis.push(this.columnData[i])

        }
      }
       //@ts-ignore
      Highcharts.chart('container2', {
        chart: {
          type: 'bar',
        },
        title: {
          text: '',
        },
        xAxis: {
          categories: this.columnXaxis,
          crosshair: true,
           labels: {
    // rotation: -45,
    step: 1,       // Show every label
  },
        },
        yAxis: {
          min: 0,
          max:3,
          tickInterval: 1
          // title: {
          //   text: 'Patients By Center',
          // },
        },
  
        credits: {
          enabled: false
        },
        tooltip: {
          // headerFormat: '<span style="font-size:10px">{point.key}:{point.y:.1f}</span><table>',
          pointFormat:
            // '<td style="color:{series.color};padding:0">{series.name}: </td>' +
            '<table><tr><td><span style="font-size:10px">{point.key} : {point.y:.1f}</span></td></tr></table>',
            // '<td style="padding:0"><b>{point.y:.1f}</b></td>',
          footerFormat: '</table>',
          shared: true,
          useHTML: true,
        },
        plotOptions: {
          column: {
            pointPadding: 0.2,
            borderWidth: 0,
          },
        },
        series:[{
          showInLegend:false,
          data:  this.columnYaxis.map((value, index) => {
            return {
              y: value,
              color: value==3?'green':'red',
              // color: colors2[index],
              // name: names[index]
            };
          })
        }]
      })
    })
  }
  onClick() {
    alert('There is some problem. Please try after some time');
  }
  change1(e) {

    let q1 = this.grossForm.get('question4').value
    let q2 = this.grossForm.get('question5').value
    let q3 = this.grossForm.get('question6').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showGross0To3 = true
    } else {

      this.showGross0To3 = false
      this.grossForm.patchValue({
        question1: '',
        question2: '',
        question3: ''
      })
    }
  }
  change2(e) {

    let q1 = this.grossForm.get('question7').value
    let q2 = this.grossForm.get('question8').value
    let q3 = this.grossForm.get('question9').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showGross3To6 = true
    } else if (this.showGross3To6) {

      this.grossForm.patchValue({
        question4: '',
        question5: '',
        question6: ''
      })
      this.showGross3To6 = false
      this.change1(e)
    }

  }
  change3(e) {

    let q1 = this.grossForm.get('question10').value
    let q2 = this.grossForm.get('question11').value
    let q3 = this.grossForm.get('question12').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showGross6To9 = true
    } else if (this.showGross6To9) {

      this.grossForm.patchValue({
        question7: '',
        question8: '',
        question9: ''
      })
      this.showGross6To9 = false
      this.change2(e)
    }

  }
  change4(e) {

    let q1 = this.grossForm.get('question13').value
    let q2 = this.grossForm.get('question14').value
    let q3 = this.grossForm.get('question15').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showGross9To12 = true
    } else if (this.showGross9To12) {

      this.grossForm.patchValue({
        question10: '',
        question11: '',
        question12: ''
      })
      this.showGross9To12 = false
      this.change3(e)
    }
  }
  change5(e) {

    let q1 = this.grossForm.get('question16').value
    let q2 = this.grossForm.get('question17').value
    let q3 = this.grossForm.get('question18').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showGross12To18 = true
    } else if (this.showGross12To18) {

      this.grossForm.patchValue({
        question13: '',
        question14: '',
        question15: ''
      })
      this.showGross12To18 = false
      this.change4(e)
    }
  }
  change6(e) {

    let q1 = this.grossForm.get('question19').value
    let q2 = this.grossForm.get('question20').value
    let q3 = this.grossForm.get('question21').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showGross18To24 = true
    } else if (this.showGross18To24) {

      this.grossForm.patchValue({
        question16: '',
        question17: '',
        question18: ''
      })
      this.showGross18To24 = false
      this.change5(e)
    }
  }
  change7(e) {

    let q1 = this.grossForm.get('question22').value
    let q2 = this.grossForm.get('question23').value
    let q3 = this.grossForm.get('question24').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showGross24To30 = true
    } else if (this.showGross24To30) {

      this.grossForm.patchValue({
        question19: '',
        question20: '',
        question21: ''
      })
      this.showGross24To30 = false
      this.change6(e)
    }
  }
  change8(e) {

    let q1 = this.grossForm.get('question25').value
    let q2 = this.grossForm.get('question26').value
    let q3 = this.grossForm.get('question27').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showGross30To36 = true
    } else if (this.showGross30To36) {

      this.grossForm.patchValue({
        question22: '',
        question23: '',
        question24: ''
      })
      this.showGross30To36 = false
      this.change7(e)
    }
  }
  change9(e) {

    let q1 = this.grossForm.get('question28').value
    let q2 = this.grossForm.get('question29').value
    let q3 = this.grossForm.get('question30').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showGross36To42 = true
    } else if (this.showGross36To42) {

      this.grossForm.patchValue({
        question25: '',
        question26: '',
        question27: ''
      })
      this.showGross36To42 = false
      this.change8(e)
    }
  }
  change10(e) {
    let q1 = this.grossForm.get('question31').value
    let q2 = this.grossForm.get('question32').value
    let q3 = this.grossForm.get('question33').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showGross42To48 = true
    } else if (this.showGross42To48) {

      this.grossForm.patchValue({
        question28: '',
        question29: '',
        question30: ''
      })
      this.showGross42To48 = false
      this.change9(e)
    }
  }
  change11(e) {
    let q1 = this.grossForm.get('question34').value
    let q2 = this.grossForm.get('question35').value
    let q3 = this.grossForm.get('question36').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showGross48To54 = true
    } else if (this.showGross48To54) {
      this.grossForm.patchValue({
        question31: '',
        question32: '',
        question33: ''
      })

      this.showGross48To54 = false
      this.change10(e)
    }
  }
  change12(e) {

    let q1 = this.fineForm.get('question40').value
    let q2 = this.fineForm.get('question41').value
    let q3 = this.fineForm.get('question42').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showFine0To3 = true
    } else if (this.showFine0To3) {
      this.showFine0To3 = false
      this.fineForm.patchValue({
        question37: '',
        question38: '',
        question49: ''
      })
    }
  }
  change13(e) {

    let q1 = this.fineForm.get('question43').value
    let q2 = this.fineForm.get('question44').value
    let q3 = this.fineForm.get('question45').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showFine3To6 = true
    } else if (this.showFine3To6) {
      this.showFine3To6 = false
      this.fineForm.patchValue({
        question40: '',
        question41: '',
        question42: ''
      })
      this.change12(e)
    }
  }
  change14(e) {

    let q1 = this.fineForm.get('question46').value
    let q2 = this.fineForm.get('question47').value
    let q3 = this.fineForm.get('question48').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showFine6To9 = true
    } else if (this.showFine6To9) {
      this.showFine6To9 = false
      this.fineForm.patchValue({
        question43: '',
        question44: '',
        question45: ''
      })
      this.change13(e)
    }
  }
  change15(e) {

    let q1 = this.fineForm.get('question49').value
    let q2 = this.fineForm.get('question50').value
    let q3 = this.fineForm.get('question51').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showFine9To12 = true
    } else if (this.showFine9To12) {
      this.showFine9To12 = false
      this.fineForm.patchValue({
        question46: '',
        question47: '',
        question48: ''
      })
      this.change14(e)
    }
  }
  change16(e) {

    let q1 = this.fineForm.get('question52').value
    let q2 = this.fineForm.get('question53').value
    let q3 = this.fineForm.get('question54').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showFine12To18 = true
    } else if (this.showFine12To18) {
      this.showFine12To18 = false
      this.fineForm.patchValue({
        question49: '',
        question50: '',
        question51: ''
      })
      this.change15(e)
    }
  }
  change17(e) {

    let q1 = this.fineForm.get('question55').value
    let q2 = this.fineForm.get('question56').value
    let q3 = this.fineForm.get('question57').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showFine18To24 = true
    } else if (this.showFine18To24) {
      this.showFine18To24 = false
      this.fineForm.patchValue({
        question52: '',
        question53: '',
        question54: ''
      })
      this.change16(e)
    }
  }
  change18(e) {

    let q1 = this.fineForm.get('question58').value
    let q2 = this.fineForm.get('question59').value
    let q3 = this.fineForm.get('question60').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showFine24To30 = true
    } else if (this.showFine24To30) {
      this.showFine24To30 = false
      this.fineForm.patchValue({
        question55: '',
        question56: '',
        question57: ''
      })
      this.change17(e)
    }
  }
  change19(e) {

    let q1 = this.fineForm.get('question61').value
    let q2 = this.fineForm.get('question62').value
    let q3 = this.fineForm.get('question63').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showFine30To36 = true
    } else if (this.showFine30To36) {
      this.showFine30To36 = false
      this.fineForm.patchValue({
        question58: '',
        question59: '',
        question60: ''
      })
      this.change18(e)
    }
  }
  change20(e) {

    let q1 = this.fineForm.get('question64').value
    let q2 = this.fineForm.get('question65').value
    let q3 = this.fineForm.get('question66').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showFine36To42 = true
    } else if (this.showFine36To42) {
      this.showFine36To42 = false
      this.fineForm.patchValue({
        question61: '',
        question62: '',
        question63: ''
      })
      this.change19(e)
    }
  }
  change21(e) {

    let q1 = this.fineForm.get('question67').value
    let q2 = this.fineForm.get('question68').value
    let q3 = this.fineForm.get('question69').value

    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showFine42To48 = true
    } else if (this.showFine42To48) {
      this.showFine42To48 = false
      this.fineForm.patchValue({
        question64: '',
        question65: '',
        question66: ''
      })
      this.change20(e)
    }
  }
  change22(e) {
    let q1 = this.fineForm.get('question70').value
    let q2 = this.fineForm.get('question71').value
    let q3 = this.fineForm.get('question72').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showFine48To54 = true
    } else if (this.showFine48To54) {
      this.showFine48To54 = false
      this.fineForm.patchValue({
        question67: '',
        question68: '',
        question69: ''
      })
      this.change21(e)
    }
  }
  change23(e) {
    let q1 = this.selfForm.get('question106').value
    let q2 = this.selfForm.get('question107').value
    let q3 = this.selfForm.get('question108').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSelf48To54 = true
    } else if (this.showSelf48To54) {
      this.showSelf48To54 = false
      this.selfForm.patchValue({
        question103: '',
        question104: '',
        question105: ''
      })
      this.change24(e)
    }
  }
  change24(e) {
    let q1 = this.selfForm.get('question103').value
    let q2 = this.selfForm.get('question104').value
    let q3 = this.selfForm.get('question105').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSelf42To48 = true
    } else if (this.showSelf42To48) {
      this.showSelf42To48 = false
      this.selfForm.patchValue({
        question100: '',
        question101: '',
        question102: ''
      })
      this.change25(e)
    }
  }
  change25(e) {
    let q1 = this.selfForm.get('question100').value
    let q2 = this.selfForm.get('question101').value
    let q3 = this.selfForm.get('question102').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSelf36To42 = true
    } else if (this.showSelf36To42) {
      this.showSelf36To42 = false
      this.selfForm.patchValue({
        question97: '',
        question98: '',
        question99: ''
      })
      this.change26(e)
    }
  }
  change26(e) {
    let q1 = this.selfForm.get('question97').value
    let q2 = this.selfForm.get('question98').value
    let q3 = this.selfForm.get('question99').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSelf30To36 = true
    } else if (this.showSelf30To36) {
      this.showSelf30To36 = false
      this.selfForm.patchValue({
        question94: '',
        question95: '',
        question96: ''
      })
      this.change27(e)
    }
  }
  change27(e) {
    let q1 = this.selfForm.get('question94').value
    let q2 = this.selfForm.get('question95').value
    let q3 = this.selfForm.get('question96').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSelf24To30 = true
    } else if (this.showSelf24To30) {
      this.showSelf24To30 = false
      this.selfForm.patchValue({
        question91: '',
        question92: '',
        question93: ''
      })
      this.change28(e)
    }
  }
  change28(e) {
    let q1 = this.selfForm.get('question91').value
    let q2 = this.selfForm.get('question92').value
    let q3 = this.selfForm.get('question93').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSelf18To24 = true
    } else if (this.showSelf18To24) {
      this.showSelf18To24 = false
      this.selfForm.patchValue({
        question88: '',
        question89: '',
        question90: ''
      })
      this.change29(e)
    }
  }
  change29(e) {
    let q1 = this.selfForm.get('question88').value
    let q2 = this.selfForm.get('question89').value
    let q3 = this.selfForm.get('question90').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSelf12To18 = true
    } else if (this.showSelf12To18) {
      this.showSelf12To18 = false
      this.selfForm.patchValue({
        question85: '',
        question86: '',
        question87: ''
      })
      this.change30(e)
    }
  }
  change30(e) {
    let q1 = this.selfForm.get('question85').value
    let q2 = this.selfForm.get('question86').value
    let q3 = this.selfForm.get('question87').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSelf9To12 = true
    } else if (this.showSelf9To12) {
      this.showSelf9To12 = false
      this.selfForm.patchValue({
        question82: '',
        question83: '',
        question84: ''
      })
      this.change31(e)
    }
  }
  change31(e) {
    let q1 = this.selfForm.get('question82').value
    let q2 = this.selfForm.get('question83').value
    let q3 = this.selfForm.get('question84').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSelf6To9 = true
    } else if (this.showSelf6To9) {
      this.showSelf6To9 = false
      this.selfForm.patchValue({
        question79: '',
        question80: '',
        question81: ''
      })
      this.change32(e)
    }
  }
  change32(e) {
    let q1 = this.selfForm.get('question79').value
    let q2 = this.selfForm.get('question80').value
    let q3 = this.selfForm.get('question81').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSelf3To6 = true
    } else if (this.showSelf3To6) {
      this.showSelf3To6 = false
      this.selfForm.patchValue({
        question76: '',
        question77: '',
        question78: ''
      })
      this.change33(e)
    }
  }
  change33(e) {
    let q1 = this.selfForm.get('question76').value
    let q2 = this.selfForm.get('question77').value
    let q3 = this.selfForm.get('question78').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSelf0To3 = true
    } else if (this.showSelf0To3) {
      this.showSelf0To3 = false
      this.selfForm.patchValue({
        question73: '',
        question74: '',
        question75: ''
      })

    }
  }
  change34(e) {
    let q1 = this.problemForm.get('question142').value
    let q2 = this.problemForm.get('question143').value
    let q3 = this.problemForm.get('question144').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showProblem48To54 = true
    } else if (this.showProblem48To54) {
      this.showProblem48To54 = false
      this.problemForm.patchValue({
        question139: '',
        question140: '',
        question141: ''
      })
      this.change35(e)
    }
  }
  change35(e) {
    let q1 = this.problemForm.get('question139').value
    let q2 = this.problemForm.get('question140').value
    let q3 = this.problemForm.get('question141').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showProblem42To48 = true
    } else if (this.showProblem42To48) {
      this.showProblem42To48 = false
      this.problemForm.patchValue({
        question136: '',
        question137: '',
        question138: ''
      })
      this.change36(e)
    }
  }
  change36(e) {
    let q1 = this.problemForm.get('question136').value
    let q2 = this.problemForm.get('question137').value
    let q3 = this.problemForm.get('question138').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showProblem36To42 = true
    } else if (this.showProblem36To42) {
      this.showProblem36To42 = false
      this.problemForm.patchValue({
        question133: '',
        question134: '',
        question135: ''
      })
      this.change37(e)
    }
  }
  change37(e) {
    let q1 = this.problemForm.get('question133').value
    let q2 = this.problemForm.get('question134').value
    let q3 = this.problemForm.get('question135').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showProblem30To36 = true
    } else if (this.showProblem30To36) {
      this.showProblem30To36 = false
      this.problemForm.patchValue({
        question130: '',
        question131: '',
        question132: ''
      })
      this.change38(e)

    }
  }
  change38(e) {
    let q1 = this.problemForm.get('question130').value
    let q2 = this.problemForm.get('question131').value
    let q3 = this.problemForm.get('question132').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showProblem24To30 = true
    } else if (this.showProblem24To30) {
      this.showProblem24To30 = false
      this.problemForm.patchValue({
        question127: '',
        question128: '',
        question129: ''
      })
      this.change39(e)

    }
  }
  change39(e) {
    let q1 = this.problemForm.get('question127').value
    let q2 = this.problemForm.get('question128').value
    let q3 = this.problemForm.get('question129').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showProblem18To24 = true
    } else if (this.showProblem18To24) {
      this.showProblem18To24 = false
      this.problemForm.patchValue({
        question124: '',
        question125: '',
        question126: ''
      })
      this.change40(e)

    }
  }
  change40(e) {
    let q1 = this.problemForm.get('question124').value
    let q2 = this.problemForm.get('question125').value
    let q3 = this.problemForm.get('question126').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showProblem12To18 = true
    } else if (this.showProblem12To18) {
      this.showProblem12To18 = false
      this.problemForm.patchValue({
        question121: '',
        question122: '',
        question123: ''
      })
      this.change41(e)

    }
  }
  change41(e) {
    let q1 = this.problemForm.get('question121').value
    let q2 = this.problemForm.get('question122').value
    let q3 = this.problemForm.get('question123').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showProblem9To12 = true
    } else if (this.showProblem9To12) {
      this.showProblem9To12 = false
      this.problemForm.patchValue({
        question118: '',
        question119: '',
        question120: ''
      })
      this.change42(e)

    }
  }
  change42(e) {
    let q1 = this.problemForm.get('question118').value
    let q2 = this.problemForm.get('question119').value
    let q3 = this.problemForm.get('question120').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showProblem6To9 = true
    } else if (this.showProblem6To9) {
      this.showProblem6To9 = false
      this.problemForm.patchValue({
        question115: '',
        question116: '',
        question117: ''
      })
      this.change43(e)

    }
  }
  change43(e) {
    let q1 = this.problemForm.get('question115').value
    let q2 = this.problemForm.get('question116').value
    let q3 = this.problemForm.get('question117').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showProblem3To6 = true
    } else if (this.showProblem3To6) {
      this.showProblem3To6 = false
      this.problemForm.patchValue({
        question112: '',
        question113: '',
        question114: ''
      })
      this.change44(e)

    }
  }
  change44(e) {
    let q1 = this.problemForm.get('question112').value
    let q2 = this.problemForm.get('question113').value
    let q3 = this.problemForm.get('question114').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showProblem0To3 = true
    } else if (this.showProblem0To3) {
      this.showProblem0To3 = false
      this.problemForm.patchValue({
        question109: '',
        question110: '',
        question111: ''
      })

    }
  }
  change45(e) {
    
    let q1 = this.emotionalForm.get('question178').value
    let q2 = this.emotionalForm.get('question179').value
    let q3 = this.emotionalForm.get('question180').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showEmotional48To54 = true
    } else if (this.showEmotional48To54) {
      this.showEmotional48To54 = false
      this.emotionalForm.patchValue({
        question175: '',
        question176: '',
        question177: ''
      })
      this.change46(e)
    }
  }
  change46(e) {
    let q1 = this.emotionalForm.get('question175').value
    let q2 = this.emotionalForm.get('question176').value
    let q3 = this.emotionalForm.get('question177').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showEmotional42To48 = true
    } else if (this.showEmotional42To48) {
      this.showEmotional42To48 = false
      this.emotionalForm.patchValue({
        question172: '',
        question173: '',
        question174: ''
      })
      this.change47(e)
    }
  }
  change47(e) {
    let q1 = this.emotionalForm.get('question172').value
    let q2 = this.emotionalForm.get('question173').value
    let q3 = this.emotionalForm.get('question174').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showEmotional36To42 = true
    } else if (this.showEmotional36To42) {
      this.showEmotional36To42 = false
      this.emotionalForm.patchValue({
        question169: '',
        question170: '',
        question171: ''
      })
      this.change48(e)

    }
  }
  change48(e) {
    let q1 = this.emotionalForm.get('question169').value
    let q2 = this.emotionalForm.get('question170').value
    let q3 = this.emotionalForm.get('question171').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showEmotional30To36 = true
    } else if (this.showEmotional30To36) {
      this.showEmotional30To36 = false
      this.emotionalForm.patchValue({
        question166: '',
        question167: '',
        question168: ''
      })
      this.change49(e)

    }
  }
  change49(e) {
    let q1 = this.emotionalForm.get('question166').value
    let q2 = this.emotionalForm.get('question167').value
    let q3 = this.emotionalForm.get('question168').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showEmotional24To30 = true
    } else if (this.showEmotional24To30) {
      this.showEmotional24To30 = false
      this.emotionalForm.patchValue({
        question163: '',
        question164: '',
        question165: ''
      })
      this.change50(e)

    }
  }
  change50(e) {
    let q1 = this.emotionalForm.get('question163').value
    let q2 = this.emotionalForm.get('question164').value
    let q3 = this.emotionalForm.get('question165').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showEmotional18To24 = true
    } else if (this.showEmotional18To24) {
      this.showEmotional18To24 = false
      this.emotionalForm.patchValue({
        question160: '',
        question161: '',
        question162: ''
      })
      this.change51(e)

    }
  }
  change51(e) {
    let q1 = this.emotionalForm.get('question160').value
    let q2 = this.emotionalForm.get('question161').value
    let q3 = this.emotionalForm.get('question162').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showEmotional12To18 = true
    } else if (this.showEmotional12To18) {
      this.showEmotional12To18 = false
      this.emotionalForm.patchValue({
        question157: '',
        question158: '',
        question159: ''
      })
      this.change52(e)

    }
  }
  change52(e) {
    let q1 = this.emotionalForm.get('question157').value
    let q2 = this.emotionalForm.get('question158').value
    let q3 = this.emotionalForm.get('question159').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showEmotional9To12 = true
    } else if (this.showEmotional9To12) {
      this.showEmotional9To12 = false
      this.emotionalForm.patchValue({
        question154: '',
        question155: '',
        question156: ''
      })
      this.change53(e)

    }
  }
  change53(e) {
    let q1 = this.emotionalForm.get('question154').value
    let q2 = this.emotionalForm.get('question155').value
    let q3 = this.emotionalForm.get('question156').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showEmotional6To9 = true
    } else if (this.showEmotional6To9) {
      this.showEmotional6To9 = false
      this.emotionalForm.patchValue({
        question151: '',
        question152: '',
        question153: ''
      })
      this.change54(e)
    }
  }
  change54(e) {
    let q1 = this.emotionalForm.get('question151').value
    let q2 = this.emotionalForm.get('question152').value
    let q3 = this.emotionalForm.get('question153').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showEmotional3To6 = true
    } else if (this.showEmotional3To6) {
      this.showEmotional3To6 = false
      this.emotionalForm.patchValue({
        question148: '',
        question149: '',
        question150: ''
      })
      this.change55(e)
    }
  }
  change55(e) {
    let q1 = this.emotionalForm.get('question148').value
    let q2 = this.emotionalForm.get('question149').value
    let q3 = this.emotionalForm.get('question150').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showEmotional0To3 = true
    } else if (this.showEmotional0To3) {
      this.showEmotional0To3 = false
      this.emotionalForm.patchValue({
        question145: '',
        question146: '',
        question147: ''
      })

    }
  }
  change56(e) {
    let q1 = this.receptiveForm.get('question214').value
    let q2 = this.receptiveForm.get('question215').value
    let q3 = this.receptiveForm.get('question216').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showReceptive48To54 = true
    } else if (this.showReceptive48To54) {
      this.showReceptive48To54 = false
      this.receptiveForm.patchValue({
        question211: '',
        question212: '',
        question213: ''
      })
      this.change57(e)
    }
  }
  change57(e) {
    let q1 = this.receptiveForm.get('question211').value
    let q2 = this.receptiveForm.get('question212').value
    let q3 = this.receptiveForm.get('question213').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showReceptive42To48 = true
    } else if (this.showReceptive42To48) {
      this.showReceptive42To48 = false
      this.receptiveForm.patchValue({
        question208: '',
        question209: '',
        question210: ''
      })
      this.change58(e)
    }
  }
  change58(e) {
    let q1 = this.receptiveForm.get('question208').value
    let q2 = this.receptiveForm.get('question209').value
    let q3 = this.receptiveForm.get('question210').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showReceptive36To42 = true
    } else if (this.showReceptive36To42) {
      this.showReceptive36To42 = false
      this.receptiveForm.patchValue({
        question205: '',
        question206: '',
        question207: ''
      })
      this.change59(e)
    }
  }
  change59(e) {
    let q1 = this.receptiveForm.get('question205').value
    let q2 = this.receptiveForm.get('question206').value
    let q3 = this.receptiveForm.get('question207').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showReceptive30To36 = true
    } else if (this.showReceptive30To36) {
      this.showReceptive30To36 = false
      this.receptiveForm.patchValue({
        question202: '',
        question203: '',
        question204: ''
      })
      this.change60(e)
    }
  }
  change60(e) {
    let q1 = this.receptiveForm.get('question202').value
    let q2 = this.receptiveForm.get('question203').value
    let q3 = this.receptiveForm.get('question204').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showReceptive24To30 = true
    } else if (this.showReceptive24To30) {
      this.showReceptive24To30 = false
      this.receptiveForm.patchValue({
        question199: '',
        question200: '',
        question201: ''
      })
      this.change61(e)
    }
  }
  change61(e) {
    let q1 = this.receptiveForm.get('question199').value
    let q2 = this.receptiveForm.get('question200').value
    let q3 = this.receptiveForm.get('question201').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showReceptive18To24 = true
    } else if (this.showReceptive18To24) {
      this.showReceptive18To24 = false
      this.receptiveForm.patchValue({
        question196: '',
        question197: '',
        question198: ''
      })
      this.change62(e)
    }
  }
  change62(e) {
    let q1 = this.receptiveForm.get('question196').value
    let q2 = this.receptiveForm.get('question197').value
    let q3 = this.receptiveForm.get('question198').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showReceptive12To18 = true
    } else if (this.showReceptive12To18) {
      this.showReceptive12To18 = false
      this.receptiveForm.patchValue({
        question193: '',
        question194: '',
        question195: ''
      })
      this.change63(e)
    }
  }
  change63(e) {
    let q1 = this.receptiveForm.get('question193').value
    let q2 = this.receptiveForm.get('question194').value
    let q3 = this.receptiveForm.get('question195').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showReceptive9To12 = true
    } else if (this.showReceptive9To12) {
      this.showReceptive9To12 = false
      this.receptiveForm.patchValue({
        question190: '',
        question191: '',
        question192: ''
      })
      this.change64(e)
    }
  }
  change64(e) {
    let q1 = this.receptiveForm.get('question190').value
    let q2 = this.receptiveForm.get('question191').value
    let q3 = this.receptiveForm.get('question192').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showReceptive6To9 = true
    } else if (this.showReceptive6To9) {
      this.showReceptive6To9 = false
      this.receptiveForm.patchValue({
        question187: '',
        question188: '',
        question189: ''
      })
      this.change65(e)
    }
  }
  change65(e) {
    let q1 = this.receptiveForm.get('question187').value
    let q2 = this.receptiveForm.get('question188').value
    let q3 = this.receptiveForm.get('question189').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showReceptive3To6 = true
    } else if (this.showReceptive3To6) {
      this.showReceptive3To6 = false
      this.receptiveForm.patchValue({
        question184: '',
        question185: '',
        question186: ''
      })
      this.change66(e)
    }
  }
  change66(e) {
    let q1 = this.receptiveForm.get('question184').value
    let q2 = this.receptiveForm.get('question185').value
    let q3 = this.receptiveForm.get('question186').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showReceptive0To3 = true
    } else if (this.showReceptive0To3) {
      this.showReceptive0To3 = false
      this.receptiveForm.patchValue({
        question181: '',
        question182: '',
        question183: ''
      })

    }
  }
  change67(e) {
    let q1 = this.expressiveForm.get('question250').value
    let q2 = this.expressiveForm.get('question251').value
    let q3 = this.expressiveForm.get('question252').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showExpressive48To54 = true
    } else if (this.showExpressive48To54) {
      this.showExpressive48To54 = false
      this.expressiveForm.patchValue({
        question247: '',
        question248: '',
        question249: ''
      })
      this.change68(e)
    }
  }
  change68(e) {
    let q1 = this.expressiveForm.get('question247').value
    let q2 = this.expressiveForm.get('question248').value
    let q3 = this.expressiveForm.get('question249').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showExpressive42To48 = true
    } else if (this.showExpressive42To48) {
      this.showExpressive42To48 = false
      this.expressiveForm.patchValue({
        question244: '',
        question245: '',
        question246: ''
      })
      this.change69(e)
    }
  }
  change69(e) {
    let q1 = this.expressiveForm.get('question244').value
    let q2 = this.expressiveForm.get('question245').value
    let q3 = this.expressiveForm.get('question246').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showExpressive36To42 = true
    } else if (this.showExpressive36To42) {
      this.showExpressive36To42 = false
      this.expressiveForm.patchValue({
        question241: '',
        question242: '',
        question243: ''
      })
      this.change70(e)

    }
  }
  change70(e) {
    let q1 = this.expressiveForm.get('question241').value
    let q2 = this.expressiveForm.get('question242').value
    let q3 = this.expressiveForm.get('question243').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showExpressive30To36 = true
    } else if (this.showExpressive30To36) {
      this.showExpressive30To36 = false
      this.expressiveForm.patchValue({
        question238: '',
        question239: '',
        question240: ''
      })
      this.change71(e)

    }
  }
  change71(e) {
    let q1 = this.expressiveForm.get('question238').value
    let q2 = this.expressiveForm.get('question239').value
    let q3 = this.expressiveForm.get('question240').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showExpressive24To30 = true
    } else if (this.showExpressive24To30) {
      this.showExpressive24To30 = false
      this.expressiveForm.patchValue({
        question235: '',
        question236: '',
        question237: ''
      })
      this.change72(e)

    }
  }
  change72(e) {
    let q1 = this.expressiveForm.get('question235').value
    let q2 = this.expressiveForm.get('question236').value
    let q3 = this.expressiveForm.get('question237').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showExpressive18To24 = true
    } else if (this.showExpressive18To24) {
      this.showExpressive18To24 = false
      this.expressiveForm.patchValue({
        question232: '',
        question233: '',
        question234: ''
      })
      this.change73(e)

    }
  }
  change73(e) {
    let q1 = this.expressiveForm.get('question232').value
    let q2 = this.expressiveForm.get('question233').value
    let q3 = this.expressiveForm.get('question234').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showExpressive12To18 = true
    } else if (this.showExpressive12To18) {
      this.showExpressive12To18 = false
      this.expressiveForm.patchValue({
        question229: '',
        question230: '',
        question231: ''
      })
      this.change74(e)

    }
  }
  change74(e) {
    let q1 = this.expressiveForm.get('question229').value
    let q2 = this.expressiveForm.get('question230').value
    let q3 = this.expressiveForm.get('question231').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showExpressive9To12 = true
    } else if (this.showExpressive9To12) {
      this.showExpressive9To12 = false
      this.expressiveForm.patchValue({
        question226: '',
        question227: '',
        question228: ''
      })
      this.change75(e)

    }
  }
  change75(e) {
    let q1 = this.expressiveForm.get('question226').value
    let q2 = this.expressiveForm.get('question227').value
    let q3 = this.expressiveForm.get('question228').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showExpressive6To9 = true
    } else if (this.showExpressive6To9) {
      this.showExpressive6To9 = false
      this.expressiveForm.patchValue({
        question223: '',
        question224: '',
        question225: ''
      })
      this.change76(e)

    }
  }
  change76(e) {
    let q1 = this.expressiveForm.get('question223').value
    let q2 = this.expressiveForm.get('question224').value
    let q3 = this.expressiveForm.get('question225').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showExpressive3To6 = true
    } else if (this.showExpressive3To6) {
      this.showExpressive3To6 = false
      this.expressiveForm.patchValue({
        question220: '',
        question221: '',
        question222: ''
      })
      this.change77(e)

    }
  }
  change77(e) {
    let q1 = this.expressiveForm.get('question220').value
    let q2 = this.expressiveForm.get('question221').value
    let q3 = this.expressiveForm.get('question222').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showExpressive0To3 = true
    } else if (this.showExpressive0To3) {
      this.showExpressive0To3 = false
      this.expressiveForm.patchValue({
        question217: '',
        question218: '',
        question219: ''
      })

    }
  }
  change78(e) {
    let q1 = this.socialForm.get('question286').value
    let q2 = this.socialForm.get('question287').value
    let q3 = this.socialForm.get('question288').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSocial48To54 = true
    } else if (this.showSocial48To54) {
      this.showSocial48To54 = false
      this.socialForm.patchValue({
        question283: '',
        question284: '',
        question285: ''
      })
      this.change79(e)
    }
  }
  change79(e) {
    let q1 = this.socialForm.get('question283').value
    let q2 = this.socialForm.get('question284').value
    let q3 = this.socialForm.get('question285').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSocial42To48 = true
    } else if (this.showSocial42To48) {
      this.showSocial42To48 = false
      this.socialForm.patchValue({
        question280: '',
        question281: '',
        question282: ''
      })
      this.change80(e)
    }
  }
  change80(e) {
    let q1 = this.socialForm.get('question280').value
    let q2 = this.socialForm.get('question281').value
    let q3 = this.socialForm.get('question282').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSocial36To42 = true
    } else if (this.showSocial36To42) {
      this.showSocial36To42 = false
      this.socialForm.patchValue({
        question277: '',
        question278: '',
        question279: ''
      })
      this.change81(e)

    }
  }
  change81(e) {
    let q1 = this.socialForm.get('question277').value
    let q2 = this.socialForm.get('question278').value
    let q3 = this.socialForm.get('question279').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSocial30To36 = true
    } else if (this.showSocial30To36) {
      this.showSocial30To36 = false
      this.socialForm.patchValue({
        question274: '',
        question275: '',
        question276: ''
      })
      this.change82(e)

    }
  }
  change82(e) {
    let q1 = this.socialForm.get('question274').value
    let q2 = this.socialForm.get('question275').value
    let q3 = this.socialForm.get('question276').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSocial24To30 = true
    } else if (this.showSocial24To30) {
      this.showSocial24To30 = false
      this.socialForm.patchValue({
        question271: '',
        question272: '',
        question273: ''
      })
      this.change83(e)

    }
  }
  change83(e) {
    let q1 = this.socialForm.get('question271').value
    let q2 = this.socialForm.get('question272').value
    let q3 = this.socialForm.get('question273').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSocial18To24 = true
    } else if (this.showSocial18To24) {
      this.showSocial18To24 = false
      this.socialForm.patchValue({
        question268: '',
        question269: '',
        question270: ''
      })
      this.change84(e)

    }
  }
  change84(e) {
    let q1 = this.socialForm.get('question268').value
    let q2 = this.socialForm.get('question269').value
    let q3 = this.socialForm.get('question270').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSocial12To18 = true
    } else if (this.showSocial12To18) {
      this.showSocial12To18 = false
      this.socialForm.patchValue({
        question265: '',
        question266: '',
        question267: ''
      })
      this.change85(e)

    }
  }
  change85(e) {
    let q1 = this.socialForm.get('question265').value
    let q2 = this.socialForm.get('question266').value
    let q3 = this.socialForm.get('question267').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSocial9To12 = true
    } else if (this.showSocial9To12) {
      this.showSocial9To12 = false
      this.socialForm.patchValue({
        question262: '',
        question263: '',
        question264: ''
      })

      this.change86(e)
    }
  }
  change86(e) {
    let q1 = this.socialForm.get('question262').value
    let q2 = this.socialForm.get('question263').value
    let q3 = this.socialForm.get('question264').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSocial6To9 = true
    } else if (this.showSocial6To9) {
      this.showSocial6To9 = false
      this.socialForm.patchValue({
        question259: '',
        question260: '',
        question261: ''
      })
      this.change87(e)
    }
  }
  change87(e) {
    let q1 = this.socialForm.get('question259').value
    let q2 = this.socialForm.get('question260').value
    let q3 = this.socialForm.get('question261').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSocial3To6 = true
    } else if (this.showSocial3To6) {
      this.showSocial3To6 = false
      this.socialForm.patchValue({
        question256: '',
        question257: '',
        question258: ''
      })
      this.change88(e)
    }
  }
  change88(e) {
    let q1 = this.socialForm.get('question256').value
    let q2 = this.socialForm.get('question257').value
    let q3 = this.socialForm.get('question258').value
    if (q1 == 'No' || q2 == 'No' || q3 == 'No') {
      this.showSocial0To3 = true
    } else if (this.showSocial0To3) {
      this.showSocial0To3 = false
      this.socialForm.patchValue({
        question253: '',
        question254: '',
        question255: ''
      })

    }
  }



  changeForm(e) {
    let x = e.target.value
    this.showGrossMotor = false;
    this.showFineMotor = false;
    this.showSelfHelp = false;
    this.showProblemSolving = false;
    this.showEmotional = false;
    this.showReceptiveLanguage = false;
    this.showExpressiveLanguage = false;
    this.showSocialSkills = false;
    if (x == "GROSS MOTOR") {
      this.showGrossMotor = true;
    } else if (x == "FINE MOTOR") {
      this.showFineMotor = true;
    } else if (x == "SELF-HELP") {
      this.showSelfHelp = true;
    } else if (x == "PROBLEM-SOLVING") {
      this.showProblemSolving = true;
    } else if (x == "EMOTIONAL") {
      this.showEmotional = true;
    } else if (x == "RECEPTIVE LANGUAGE") {
      this.showReceptiveLanguage = true;
    } else if (x == "EXPRESSIVE LANGUAGE") {
      this.showExpressiveLanguage = true;
    } else if (x == "SOCIAL SKILLS") {
      this.showSocialSkills = true;
    }
  }
  changeGraph(e){
    this.viewData(e.target.value)
  }
  skipGrossMotor(data) {
    this.showGrossMotor = false; this.showFineMotor = true
    this.parentForm.patchValue({
      selectForm: 'FINE MOTOR'
    })
  }
  skipFineMotor() {
    this.showFineMotor = false; this.showSelfHelp = true
    this.parentForm.patchValue({
      selectForm: 'SELF-HELP'
    })
  }
  skipSelfHelp() {
    this.showSelfHelp = false;
    this.showProblemSolving = true
    this.parentForm.patchValue({
      selectForm: 'PROBLEM-SOLVING'
    })

  }
  skipProblemSolving() {
    this.showProblemSolving = false;
    this.showEmotional = true
    this.parentForm.patchValue({
      selectForm: 'EMOTIONAL'
    })
  }
  skipEmotional() {
    this.showEmotional = false;
    this.showReceptiveLanguage = true
    this.parentForm.patchValue({
      selectForm: 'RECEPTIVE LANGUAGE'
    })
  }
  skipReceptiveLanguage() {
    this.showReceptiveLanguage = false;
    this.showExpressiveLanguage = true;
    this.parentForm.patchValue({
      selectForm: 'EXPRESSIVE LANGUAGE'
    })
  }
  skipExpressiveLanguage() {
    this.showExpressiveLanguage = false;
    this.showSocialSkills = true
    this.parentForm.patchValue({
      selectForm: 'SOCIAL SKILLS'
    })
  }
  results = [];
  submitGrossMotor(data) {
    
    // data['grossmotoryes'] = this.grossmotoryes;
    // data['grossmotorno'] = this.grossmotorno;
    this.showGrossMotor = false; this.showFineMotor = true
    this.parentForm.patchValue({
      selectForm: 'FINE MOTOR'
    })
    data['pid'] = this.PID;
    data['Aid'] = this.AID;
    let startRangeStart = 6
    let endRangeStart = 12
    for (let i = 1; i <= 36; i += 3) {
      let countYes = 0;
      let countNo = 0;

      for (let j = i; j <= i + 2; j++) {
        const questionKey = 'question' + j;
        if (data[questionKey] === 'Yes') {
          countYes++;
        } else if (data[questionKey] === 'No') {
          countNo++;
        }
      }

      let startRange = i - 1;
      let endRange = i + 2;
      let variableNameYes;
      let variableNameNo;
      if (i <= 12) {
        variableNameYes = `grossMotor${startRange}To${endRange}Yes`;
        variableNameNo = `grossMotor${startRange}To${endRange}No`;

      } else {
        startRangeStart += 6;
        endRangeStart += 6;
        variableNameYes = `grossMotor${startRangeStart}To${endRangeStart}Yes`;
        variableNameNo = `grossMotor${startRangeStart}To${endRangeStart}No`;

      }

      // Assign the counts to the corresponding variables
      data[variableNameYes] = countYes
      data[variableNameNo] = countNo
    }
    //  data['grossmotoryes'] = this.grossmotoryes;
    //  data['grossmotorno'] = this.grossmotorno;
    //  for (let i = 1; i <= 34; i++) {

    //   const questionKey = 'question' + i;
    //   if (data[questionKey] === 'Yes') {
    //     this.grossmotoryes++;
    //   }
    //   if (data[questionKey] === 'No') {
    //     this.grossmotorno++;
    //   }
    // }
    // if (data['question4B'] === 'Yes') {
    //   this.grossmotoryes++;
    // }
    // if (data['question4B'] === 'No') {
    //   this.grossmotorno++;
    // }
    // if (data['question4C'] === 'Yes') {
    //   this.grossmotoryes++;
    // }
    // if (data['question4C'] === 'No') {
    //   this.grossmotorno++;
    // }
    //  data['grossmotoryes'] = this.grossmotoryes;
    //  data['grossmotorno'] = this.grossmotorno;
    
    this.histservice.submitGrossMotorForm(data).subscribe(x => {
      if (x.hasOwnProperty('msg')) {
        this.toast.success({
          detail: 'Success',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });
        document.getElementById('closebuttonl').click();

      } else {
        this.toast.error({
          detail: 'Error',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });

      }

      this.grossmotoryes = 0;
      this.grossmotorno = 0;
    });

  }
  submitFineMotor(data) {
    
    this.showFineMotor = false; this.showSelfHelp = true
    this.parentForm.patchValue({
      selectForm: 'SELF-HELP'
    })
    data['pid'] = this.PID;
    data['Aid'] = this.AID;
   
     let startRangeStart = 6
    let endRangeStart = 12

      for (let i = 37; i <= 72; i += 3) {
      let countYes = 0;
      let countNo = 0;

      for (let j = i; j <= i + 2; j++) {
        const questionKey = 'question' + j;
        if (data[questionKey] === 'Yes') {
          countYes++;
        } else if (data[questionKey] === 'No') {
          countNo++;
        }
      }

      let startRange = i - 37;
      let endRange = i -34;
      let variableNameYes;
      let variableNameNo;
      if (i <= 48) {
        variableNameYes = `fineMotor${startRange}To${endRange}Yes`;
        variableNameNo = `fineMotor${startRange}To${endRange}No`;

      } else {
        startRangeStart += 6;
        endRangeStart += 6;
        variableNameYes = `fineMotor${startRangeStart}To${endRangeStart}Yes`;
        variableNameNo = `fineMotor${startRangeStart}To${endRangeStart}No`;

      }

      // Assign the counts to the corresponding variables
      data[variableNameYes] = countYes
      data[variableNameNo] = countNo
    }
       this.histservice.submitCKFinemotor(data).subscribe(x => {
      if (x.hasOwnProperty('msg')) {
        this.toast.success({
          detail: 'Success',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });
        document.getElementById('closebuttonl').click();

      } else {
        this.toast.error({
          detail: 'Error',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });

      }

      this.finemotoryes = 0;
      this.finemotorno = 0;
    });

  }
  submitSelfHelp(data) {
    
    this.showSelfHelp = false;
    this.showProblemSolving = true
    this.parentForm.patchValue({
      selectForm: 'PROBLEM-SOLVING'
    })
    data['pid'] = this.PID;
    data['Aid'] = this.AID;
    let startRangeStart = 6
    let endRangeStart = 12
    for (let i = 73; i <= 108; i += 3) {
      let countYes = 0;
      let countNo = 0;
      for (let j = i; j <= i + 2; j++) {
        const questionKey = 'question' + j;
        if (data[questionKey] === 'Yes') {
          countYes++;
        } else if (data[questionKey] === 'No') {
          countNo++;
        }
      }
      let startRange = i - 73;
      let endRange = i -70;
      let variableNameYes;
      let variableNameNo;
      if (i <= 84) {
        variableNameYes = `selfHelp${startRange}To${endRange}Yes`;
        variableNameNo = `selfHelp${startRange}To${endRange}No`;
      } else {
        startRangeStart += 6;
        endRangeStart += 6;
        variableNameYes = `selfHelp${startRangeStart}To${endRangeStart}Yes`;
        variableNameNo = `selfHelp${startRangeStart}To${endRangeStart}No`;
      }
      // Assign the counts to the corresponding variables
      data[variableNameYes] = countYes
      data[variableNameNo] = countNo
    }
    
    this.histservice.submitCKSelfHelp(data).subscribe(x => {
      if (x.hasOwnProperty('msg')) {
        this.toast.success({
          detail: 'Success',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });
      } else {
        this.toast.error({
          detail: 'Error',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });

      }
    });

  }
  submitProblemSolving(data) {
    
    this.showProblemSolving = false;
    this.showEmotional = true
    this.parentForm.patchValue({
      selectForm: 'EMOTIONAL'
    })
    data['pid'] = this.PID;
    data['Aid'] = this.AID;
    let startRangeStart = 6
    let endRangeStart = 12
    for (let i = 109; i <= 144; i += 3) {
      let countYes = 0;
      let countNo = 0;
      for (let j = i; j <= i + 2; j++) {
        const questionKey = 'question' + j;
        if (data[questionKey] === 'Yes') {
          countYes++;
        } else if (data[questionKey] === 'No') {
          countNo++;
        }
      }
      let startRange = i - 109;
      let endRange = i -106;
      let variableNameYes;
      let variableNameNo;
      if (i <= 120) {
        variableNameYes = `problemSolving${startRange}To${endRange}Yes`;
        variableNameNo = `problemSolving${startRange}To${endRange}No`;
      } else {
        startRangeStart += 6;
        endRangeStart += 6;
        variableNameYes = `problemSolving${startRangeStart}To${endRangeStart}Yes`;
        variableNameNo = `problemSolving${startRangeStart}To${endRangeStart}No`;
      }
      // Assign the counts to the corresponding variables
      data[variableNameYes] = countYes
      data[variableNameNo] = countNo
    }
    this.histservice.submitCKProblemSolving(data).subscribe(x => {
      if (x.hasOwnProperty('msg')) {
        this.toast.success({
          detail: 'Success',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });

      } else {
        this.toast.error({
          detail: 'Error',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });

      }

      this.problemsolvingyes = 0
      this.problemsolvingno = 0
    });

  }
  submitshowEmotional(data) {
    
    this.showEmotional = false;
    this.showReceptiveLanguage = true
    this.parentForm.patchValue({
      selectForm: 'RECEPTIVE LANGUAGE'
    })
    data['pid'] = this.PID;
    data['Aid'] = this.AID;
    let startRangeStart = 6
    let endRangeStart = 12
    for (let i = 145; i <= 180; i += 3) {
      let countYes = 0;
      let countNo = 0;
      for (let j = i; j <= i + 2; j++) {
        const questionKey = 'question' + j;
        if (data[questionKey] === 'Yes') {
          countYes++;
        } else if (data[questionKey] === 'No') {
          countNo++;
        }
      }
      let startRange = i - 145;
      let endRange = i -142;
      let variableNameYes;
      let variableNameNo;
      if (i <= 156) {
        variableNameYes = `emotional${startRange}To${endRange}Yes`;
        variableNameNo = `emotional${startRange}To${endRange}No`;
      } else {
        startRangeStart += 6;
        endRangeStart += 6;
        variableNameYes = `emotional${startRangeStart}To${endRangeStart}Yes`;
        variableNameNo = `emotional${startRangeStart}To${endRangeStart}No`;
      }
      // Assign the counts to the corresponding variables
      data[variableNameYes] = countYes
      data[variableNameNo] = countNo
    }
 
    this.histservice.submitEmotionalForm(data).subscribe(x => {
      if (x.hasOwnProperty('msg')) {
        this.toast.success({
          detail: 'Success',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });

      } else {
        this.toast.error({
          detail: 'Error',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });

      }
    });

  }
  submitReceptiveLanguage(data) {
    
    this.showReceptiveLanguage = false;
    this.showExpressiveLanguage = true;
    this.parentForm.patchValue({
      selectForm: 'EXPRESSIVE LANGUAGE'
    })
    data['pid'] = this.PID;
    data['Aid'] = this.AID;
    let startRangeStart = 6
    let endRangeStart = 12
    for (let i = 181; i <= 216; i += 3) {
      let countYes = 0;
      let countNo = 0;
      for (let j = i; j <= i + 2; j++) {
        const questionKey = 'question' + j;
        if (data[questionKey] === 'Yes') {
          countYes++;
        } else if (data[questionKey] === 'No') {
          countNo++;
        }
      }
      let startRange = i - 181;
      let endRange = i -178;
      let variableNameYes;
      let variableNameNo;
      if (i <= 192) {
        variableNameYes = `receptiveLanguage${startRange}To${endRange}Yes`;
        variableNameNo = `receptiveLanguage${startRange}To${endRange}No`;
      } else {
        startRangeStart += 6;
        endRangeStart += 6;
        variableNameYes = `receptiveLanguage${startRangeStart}To${endRangeStart}Yes`;
        variableNameNo = `receptiveLanguage${startRangeStart}To${endRangeStart}No`;
      }
      // Assign the counts to the corresponding variables
      data[variableNameYes] = countYes
      data[variableNameNo] = countNo
    }
    this.histservice.submitReceptiveLanguageForm(data).subscribe(x => {
      if (x.hasOwnProperty('msg')) {
        this.toast.success({
          detail: 'Success',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });
      

      } else {
        this.toast.error({
          detail: 'Error',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });

      }
    });

  }
  submitExpressiveLanguage(data) {
    
    this.showExpressiveLanguage = false;
    this.showSocialSkills = true
    this.parentForm.patchValue({
      selectForm: 'SOCIAL SKILLS'
    })
    data['pid'] = this.PID;
    data['Aid'] = this.AID;
    let startRangeStart = 6
    let endRangeStart = 12
    for (let i = 217; i <= 252; i += 3) {
      let countYes = 0;
      let countNo = 0;
      for (let j = i; j <= i + 2; j++) {
        const questionKey = 'question' + j;
        if (data[questionKey] === 'Yes') {
          countYes++;
        } else if (data[questionKey] === 'No') {
          countNo++;
        }
      }
      let startRange = i - 217;
      let endRange = i -214;
      let variableNameYes;
      let variableNameNo;
      if (i <= 228) {
        variableNameYes = `expressiveLanguage${startRange}To${endRange}Yes`;
        variableNameNo = `expressiveLanguage${startRange}To${endRange}No`;
      } else {
        startRangeStart += 6;
        endRangeStart += 6;
        variableNameYes = `expressiveLanguage${startRangeStart}To${endRangeStart}Yes`;
        variableNameNo = `expressiveLanguage${startRangeStart}To${endRangeStart}No`;
      }
      // Assign the counts to the corresponding variables
      data[variableNameYes] = countYes
      data[variableNameNo] = countNo
    }
    debugger;
    this.histservice.submitExpressiveLanguageForm(data).subscribe(x => {
      if (x.hasOwnProperty('msg')) {
        this.toast.success({
          detail: 'Success',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });
      } else {
        this.toast.error({
          detail: 'Error',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });

      }
    });

  }
  submitSocial(data) {
    
    this.showExpressiveLanguage = false;
    this.showSocialSkills = true
   
    data['pid'] = this.PID;
    data['Aid'] = this.AID;
    let startRangeStart = 6
    let endRangeStart = 12
    for (let i = 253; i <= 288; i += 3) {
      let countYes = 0;
      let countNo = 0;
      for (let j = i; j <= i + 2; j++) {
        const questionKey = 'question' + j;
        if (data[questionKey] === 'Yes') {
          countYes++;
        } else if (data[questionKey] === 'No') {
          countNo++;
        }
      }
      let startRange = i - 253;
      let endRange = i -250;
      let variableNameYes;
      let variableNameNo;
      if (i <= 264) {
        variableNameYes = `socialSkills${startRange}To${endRange}Yes`;
        variableNameNo = `socialSkills${startRange}To${endRange}No`;
      } else {
        startRangeStart += 6;
        endRangeStart += 6;
        variableNameYes = `socialSkills${startRangeStart}To${endRangeStart}Yes`;
        variableNameNo = `socialSkills${startRangeStart}To${endRangeStart}No`;
      }
      // Assign the counts to the corresponding variables
      data[variableNameYes] = countYes
      data[variableNameNo] = countNo
    }
    this.histservice.submitSocialSkillsForm(data).subscribe(x => {
      if (x.hasOwnProperty('msg')) {
        this.toast.success({
          detail: 'Success',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });
        document.getElementById('closebuttonl').click();

      } else {
        this.toast.error({
          detail: 'Error',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });

      }
    });

  }

  SubmitData(data) {
    
    let x = this.grossForm.value
    this.countYesAnswers(x)
    // console.log(this.grossmotoryes);
    // console.log(this.grossmotorno);
    data['pid'] = this.PID;
    data['Aid'] = this.AID;
    data['grossmotoryes'] = this.grossmotoryes;
    data['grossmotorno'] = this.grossmotorno;
    data['finemotoryes'] = this.finemotoryes;
    data['finemotorno'] = this.finemotorno;
    data['selfhelpyes'] = this.selfhelpyes;
    data['selfhelpno'] = this.selfhelpno;
    data['problemsolvingyes'] = this.problemsolvingyes;
    data['problemsolvingno'] = this.problemsolvingno;
    data['emotionalyes'] = this.emotionalyes;
    data['emotionalno'] = this.emotionalno;
    data['receptiveyes'] = this.receptiveyes;
    data['receptiveno'] = this.receptiveno;
    data['expressiveyes'] = this.expressiveyes;
    data['expressiveno'] = this.expressiveno;
    data['socialyes'] = this.socialyes;
    data['socialno'] = this.socialno;
    this.histservice.submitCKDevelopmental(data).subscribe(x => {
      if (x.hasOwnProperty('msg')) {
        this.toast.success({
          detail: 'Success',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });
        document.getElementById('closebuttonl').click();

      } else {
        this.toast.error({
          detail: 'Error',
          summary: x['msg'],
          duration: ApiService.PopupTimeout,
        });

      }
      this.grossmotoryes = 0;
      this.grossmotorno = 0;
      this.finemotoryes = 0;
      this.finemotorno = 0;
      this.selfhelpyes = 0;
      this.selfhelpno = 0;
      this.problemsolvingyes = 0;
      this.problemsolvingno = 0;
      this.emotionalyes = 0;
      this.emotionalno = 0;
      this.receptiveyes = 0;
      this.receptiveno = 0;
      this.expressiveyes = 0;
      this.expressiveno = 0;
      this.socialyes = 0;
      this.socialno = 0;
    });




  }

  grossmotoryes: number = 0;
  grossmotorno: number = 0;
  finemotoryes: number = 0;
  finemotorno: number = 0;
  selfhelpyes: number = 0;
  selfhelpno: number = 0;
  problemsolvingyes: number = 0;
  problemsolvingno: number = 0;
  emotionalyes: number = 0;
  emotionalno: number = 0;
  receptiveyes: number = 0;
  receptiveno: number = 0;
  expressiveyes: number = 0;
  expressiveno: number = 0;
  socialyes: number = 0;
  socialno: number = 0;
  countYesAnswers(datas) {
    // Loop through questions 1 to 36 and count "Yes" answers
    for (let i = 1; i <= 36; i++) {

      const questionKey = 'question' + i;
      if (datas[questionKey] === 'Yes') {
        this.grossmotoryes++;
      }
      if (datas[questionKey] === 'No') {
        this.grossmotorno++;
      }
    }
    for (let i = 37; i <= 72; i++) {
      const questionKey = 'question' + i;
      if (datas[questionKey] === 'Yes') {
        this.finemotoryes++;
      }
      if (datas[questionKey] === 'No') {
        this.finemotorno++;
      }
    }
    for (let i = 73; i <= 108; i++) {
      const questionKey = 'question' + i;
      if (datas[questionKey] === 'Yes') {
        this.selfhelpyes++;
      }
      if (datas[questionKey] === 'No') {
        this.selfhelpno++;
      }
    }
    for (let i = 109; i <= 144; i++) {
      const questionKey = 'question' + i;
      if (datas[questionKey] === 'Yes') {
        this.problemsolvingyes++;
      }
      if (datas[questionKey] === 'No') {
        this.problemsolvingno++;
      }
    }
    // if (datas['question143'] === 'Yes') {
    //   this.problemsolvingyes++;
    // }
    // if (datas['question143'] === 'No') {
    //   this.problemsolvingno++;
    // }
    for (let i = 145; i <= 180; i++) {
      const questionKey = 'question' + i;
      if (datas[questionKey] === 'Yes') {
        this.emotionalyes++;
      }
      if (datas[questionKey] === 'No') {
        this.emotionalno++;
      }
    }
    for (let i = 181; i <= 216; i++) {
      const questionKey = 'question' + i;
      if (datas[questionKey] === 'Yes') {
        this.receptiveyes++;
      }
      if (datas[questionKey] === 'No') {
        this.receptiveno++;
      }
    }
    for (let i = 217; i <= 252; i++) {
      const questionKey = 'question' + i;
      if (datas[questionKey] === 'Yes') {
        this.expressiveyes++;
      }
      if (datas[questionKey] === 'No') {
        this.expressiveno++;
      }
    }
    for (let i = 253; i <= 288; i++) {
      const questionKey = 'question' + i;
      if (datas[questionKey] === 'Yes') {
        this.socialyes++;
      }
      if (datas[questionKey] === 'No') {
        this.socialno++;
      }
    }
  }
}
