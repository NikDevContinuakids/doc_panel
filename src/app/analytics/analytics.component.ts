import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { historyService } from '../common/services/history.service';
import * as Highcharts from 'highcharts';
import { DatePipe } from '@angular/common';
import { Chart } from 'angular-highcharts';
import { Options } from 'highcharts'
import * as $ from 'jquery'
// import { Chart } from 'angular-highcharts';

// import { Chart } from 'highcharts';

@Component({
  selector: 'app-analytics',
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.scss']
})

export class AnalyticsComponent implements OnInit {
  public form: FormGroup;
  public form2: FormGroup;
  public showData = [];
  public today = new Date();
  sevendaysBefore;
  onemonthBefore;
  threemonthBefore;
  sixmonthBefore;
  oneyearBefore;
  obj;
  discChart: Chart;
  discChartOptions: Options;
  discChartData = [];
  discChartXAxisData = [];
  activeButton;

  constructor(private fb: FormBuilder, private historyservice: historyService, private datePipe: DatePipe) {
    this.form = this.fb.group({
      analytics: new FormControl("700")
    })
    this.form2 = this.fb.group({
      analytics: new FormControl("707")
    })
  }
  Highcharts: typeof Highcharts = Highcharts;
  // chart:Chart;

  ngOnInit(): void {
   
    // let x=[2,3,4,5,6,7]
    // this.showData.push(...x)
    
    this.sevendaysBefore = new Date(this.today);
    this.onemonthBefore = new Date(this.today);
    this.threemonthBefore = new Date(this.today);
    this.sixmonthBefore = new Date(this.today);
    this.oneyearBefore = new Date(this.today);
    this.sevendaysBefore.setDate(this.today.getDate() - 6);
    this.onemonthBefore.setMonth(this.today.getMonth() - 1);
    this.threemonthBefore.setMonth(this.today.getMonth() - 3);
    this.sixmonthBefore.setMonth(this.today.getMonth() - 6);
    this.oneyearBefore.setMonth(this.today.getMonth() - 12);
    this.obj = {}
    this.obj['to'] = this.datePipe.transform(this.today.toDateString().substring(4, 15), 'yyyy/MM/dd')
    // this.chartDataFun('');
    // this.chartDataFun2('');
    this.userData('3month','3M');
    this.userData2('7days');
  }

  xAxisData = [];
  yAxisData = [];
  xAxisData2 = [];
  yAxisData2 = [];
  yAxisData3 = [];
  yAxisData4 = [];
 
  xAxis;
  name;
  chartDetailsData;
  chart
  chartDataFun(chartInfo){
    
    function getColorByIndex(index) {
        let colors = ['#FF0000','#00FF00','#0000FF','#FFA500','#800080','#008000','#000080','#800000','#008080','#808000','#808080','#C0C0C0','#800000','#000080','#800080','#008000','#808080','#000000','#7F7F7F','#8B4513','#9400D3','#A52A2A','#DEB887']
        return colors[index % colors.length];
    }
    let chartData=chartInfo['data']
    if(chartData.hasOwnProperty('Male')){
      
      this.name=Object.keys(chartData);
      this.xAxisData = chartData[this.name[0]].map(x => x.Date);
      this.chartDetailsData=[]
    for (let i = 0; i < this.name.length; i++) {
      const yAxisData = chartData[this.name[i]].map(x => x.count);
     
      this.chartDetailsData.push({
        name: this.name[i],
        type: 'line',
        colorByPoint: false,
        color: getColorByIndex(i),
        data: yAxisData,
      });
    }
  }else if(chartData.hasOwnProperty('New Enrollments center wise')){
    this.name=Object.keys(chartData['New Enrollments center wise'])
    this.xAxisData=chartData['New Enrollments center wise'][this.name[0]].map(x=>{
      return x.Date
    })
    this.chartDetailsData=[]
    for (let i = 0; i < this.name.length; i++) {
      const yAxisData = chartData['New Enrollments center wise'][this.name[i]].map(x => x.count);
     
      this.chartDetailsData.push({
        name: this.name[i],
        type: 'line',
        colorByPoint: false,
        color: getColorByIndex(i),
        data: yAxisData,
      });
    }
  

   
 
  }else if(chartData.hasOwnProperty('Above Ten Years')){
    this.name=Object.keys(chartData)

    this.xAxisData=chartData[this.name[0]].map(x=>{
      return x.Date
    })
    this.yAxisData=chartData[this.name[0]].map(x=>{
      return x.count
    })
    this.yAxisData2=chartData[this.name[1]].map(x=>{
      return x.count
    })
    this.yAxisData3=chartData[this.name[2]].map(x=>{
      return x.count
    })
    this.yAxisData4=chartData[this.name[3]].map(x=>{
      return x.count
    })
   
    this.chartDetailsData=[
      {
      name:this.name[0],
      type: 'line',
      colorByPoint: false,
      color:'#b6940e',
      data: this.yAxisData,
    },
    {
      name:this.name[1],
      type: 'line',
      colorByPoint: false,
      color:'#6fa8dc',
      data: this.yAxisData2,
    },
    {
      name:this.name[2],
      type: 'line',
      colorByPoint: false,
      color:'#FF66CC',
      data: this.yAxisData3,
    },
    {
      name:this.name[3],
      type: 'line',
      colorByPoint: false,
      color:'#000fff',
      data: this.yAxisData4,
    },
  ]
  }else if(chartData.hasOwnProperty('price')){
    this.xAxisData=chartData['price'].map(x=>{
      return x.Date
    })
    this.yAxisData=chartData['price'].map(x=>{
      return x.count
    })
     this.chartDetailsData=[
      {
      name:'price',
      type: 'line',
      colorByPoint: false,
      color:'#b6940e',
      data: this.yAxisData,
    }]
  }
    else{
    this.yAxisData=[]
    this.yAxisData2=[]
    this.yAxisData3=[]
    this.yAxisData4=[]
    this.xAxisData=chartData.map(x=>{
      return x.Date
    })
    this.yAxisData=chartData.map(x=>{
      return x.count
    })
    this.name=['series']
    
    this.chartDetailsData=[
      {
      name:this.name[0],
      type: 'line',
      colorByPoint: false,
      color:'#b6940e',
      data: this.yAxisData,
    },
  
   
  ]
  }


   

   

    //@ts-ignore
  this.chart=new Highcharts.chart('container4', {
    
      title: {
        text: 'Patient Data ',
      },
      xAxis: [
        {
          categories: this.xAxisData,
        },
      ],
      yAxis: [
        {
          title: {
            text: 'Data',
          },
        },
      ],
      credits: {
              enabled: false
            },

      series:this.chartDetailsData
      
        
    });
   

  }
  showGraph=true
  hideAllGraphs(){
    
    this.chart.series.forEach(series=>{
        series.hide();
    })
    this.showGraph=false
  }
  showAllGraphs(){

    this.chart.series.forEach(series=>{
        series.show();
    })
    this.showGraph=true
  }
  columnXaxis = [];
  columnYaxis = [];
  chartDetailsData2;
  chartDataFun2(data) {
    
    let chartData=data['result']
    this.columnXaxis =  chartData['xAxis']
    this.columnYaxis =  chartData['yAxis']
    let colors2 = ['#FF0000','#00FF00','#0000FF','#FFFF00','#FF00FF','#00FFFF','#FFA500','#800080','#008000','#000080','#FFC0CB','#800000','#008080','#808000','#808080','#C0C0C0','#F0F8FF','#FAEBD7','#7FFFD4','#FFE4C4','#FFEBCD','#8A2BE2','#A52A2A','#DEB887'];
    let names = ['red', 'blue', 'green', 'orange', 'purple','red', 'blue', 'green', 'orange', 'purple','red', 'blue', 'green', 'orange', 'purple']
   
    

    //@ts-ignore

    Highcharts.chart('container2', {
      chart: {
        type: 'column',
      },
      title: {
        text: 'Patients Analytics data',
      },
      xAxis: {
        categories: this.columnXaxis,
        crosshair: true,
      },
      yAxis: {
        min: 0,
        title: {
          text: 'Patients By Center',
        },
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
            color: colors2[index],
            // name: names[index]
          };
        })
      }]
    })
  }

  From;
    userData(data,btnClass){
      
      this.activeButton=btnClass
      
  if(data=='7days'){
    this.From= this.datePipe.transform(this.sevendaysBefore.toDateString().substring(4,15),'yyyy/MM/dd')

  }else if(data=='1month'){
    this.From=  this.datePipe.transform(this.onemonthBefore.toDateString().substring(4,15),'yyyy/MM/dd')

  }else if(data=='3month'){
    this.From=  this.datePipe.transform(this.threemonthBefore.toDateString().substring(4,15),'yyyy/MM/dd')

  }else if(data=='6month'){
    this.From=  this.datePipe.transform(this.sixmonthBefore.toDateString().substring(4,15),'yyyy/MM/dd')

  }else if(data=='1year'){
    this.From=  this.datePipe.transform(this.oneyearBefore.toDateString().substring(4,15),'yyyy/MM/dd')

  }
  let userData={}
  userData['analytics']= this.form.get('analytics').value
  userData['From']=this.From
  userData['To']=this.obj.to

  
  // let x=[2,3,4,5,6,7]
  // this.chartData(x);

  this.historyservice.PatientsReport(userData).subscribe(response => {
    this.chartDataFun(response)
  })


}
userData2(data) {
  
  if (data == '7days') {
    this.obj['from'] = this.datePipe.transform(
      this.sevendaysBefore.toDateString().substring(4, 15),
      'MM/dd/yyyy'
    );
  } else if (data == '1month') {
    this.obj['from'] = this.datePipe.transform(
      this.onemonthBefore.toDateString().substring(4, 15),
      'yyyy/MM/dd'
    );
  } else if (data == '3month') {
    this.obj['from'] = this.datePipe.transform(
      this.threemonthBefore.toDateString().substring(4, 15),
      'MM/dd/yyyy'
    );
  } else if (data == '6month') {
    this.obj['from'] = this.datePipe.transform(
      this.sixmonthBefore.toDateString().substring(4, 15),
      'MM/dd/yyyy'
    );
  } else if (data == '1year') {
    this.obj['from'] = this.datePipe.transform(
      this.oneyearBefore.toDateString().substring(4, 15),
      'MM/dd/yyyy'
    );
  }
  let userData = {};
  userData['analytics'] = this.form2.get('analytics').value;
  userData['From'] = this.obj.from;
  userData['To'] = this.obj.to;
  this.historyservice.PatientsReport(userData).subscribe(response => {
    this.chartDataFun2(response)
  })

  // let x = [
  //   55.9, 78.5, 110.4, 150.2, 165.0, 180.0, 145.6, 195, 230.4, 188.1,
  //   100.6, 66.4
  // ]

  // this.chartDataFun2(response);

  // this.historyservice.PatientsReport(userData).subscribe(response => {
  //   this.yAxisData=[]
  //   this.yAxisData.push(...response.count)
  // })
}

// downloadGraph(){
  
// }







changeDropdown(e) {
  e.preventDefault();
  let userData={}
  // this.obj['from']=  this.datePipe.transform( this.obj['from'],'yyyy/MM/dd')
  userData['analytics']= this.form.get('analytics').value
  userData['From']=this.From
  userData['To']=this.obj.to

  
  // let x=[2,3,4,5,6,7]
  // this.chartData(x);

  this.historyservice.PatientsReport(userData).subscribe(response => {
    this.chartDataFun(response)
  })

    }
    
  //   chartOptions: Highcharts.Options = {
  //     chart: {
  //       type: 'line',
  //       width: 700,
  //     },
  //     credits: {
  //       enabled: false
  //     },
  //     // yAxis:{
  //     //   title: undefined,
  //     // },
  //     xAxis: { categories: ['23-Jan-2023', '2-Feb-2023','23-Jan-2023', '2-Feb-2023'] },
  //     yAxis: { categories: ['10', '20', '40', '60', '80'], },
  //     title: {
  //       text: ''
  //     },

  //     series: [

  //       {
  //         name: 'XYZ',
  //         showInLegend: false,
  //         type: 'line',
  //         data: [1, 2, 3.4, 3.8, 4.2,6.2,7,8],
  //       },
  //       {
  //         showInLegend: false,

  //         type: 'line',
  //         data: [],
  //       },
  //     ],
  //   };


}
