import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DoctorService } from '../common/services/doctor.service';
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';
// import { printDiv } from './print-div';

@Component({
  selector: 'app-show-prescription',
  templateUrl: './show-prescription.component.html',
  styleUrls: ['./show-prescription.component.scss']
})
export class ShowPrescriptionComponent implements OnInit {
  appointmentId;
  DOB;
  visitId;
  patientId;
  doctorName;
  procedure;
  visitDate;
  patientName;
  visitType;
  currentDate
  currentTime
  showSpinner=false
  Branch;
  public columnData:any[]=[]
  public rowData:any[]=[]
  constructor(private route:ActivatedRoute,private doctorservice:DoctorService) { }

  ngOnInit(): void {
    
    this.currentDate=new Date().toISOString().substring(0,10)
    this.currentTime=new Date().toLocaleTimeString()
    // this.currentTime=new Date().getTime().toLocaleString()
    this.route.queryParams.subscribe(params=>{
      this.appointmentId=params['ID']
    })
    this.showprescriptionData();
  }
  patientInfo:any;
  test;
  prescriptionData;
  showprescriptionData(){
    

    let obj ={
      appointmentId:this.appointmentId
    }
    this.doctorservice.getPrescriptionDtl(obj).subscribe((response)=>{
      this.patientInfo=response['result'][0]
     this.patientName= response['result'][0].Name
     this.DOB= response['result'][0].DOB
       this.visitId= response['result'][0].visitId
       this.patientId= response['result'][0].UHID
       this.doctorName= response['result'][0].DoctorName
       this.procedure= response['result'][0].Procedure
       this.visitDate= response['result'][0].AppointDate
       this.visitType= response['result'][0].visitType

     // this.prescription=response['result'][0].Prescription
     if(response['result'][0].Prescription[0]){
      this.columnData = Object.keys(response['result'][0].Prescription[0]);

     }else{
      this.columnData=[]
     }
      this.rowData = response['result'][0].Prescription;
      try{
        this.prescriptionData=this.rowData[0].MP_Prescription
      }catch{
        this.prescriptionData=''
      }
      this.test = this.patientInfo['Branch']
      console.log(this.test)
     })
     
  }
  exportPDF(){
    
    this.showSpinner=true
    let DATA: any = document.getElementById('downloadPrescription');
    html2canvas(DATA).then((canvas) => {
      let fileWidth = 210;
      let fileHeight = (canvas.height * fileWidth) / canvas.width;
      const FILEURI = canvas.toDataURL('image/png');
      let PDF = new jsPDF('p', 'mm', 'a4');
      let position = 0;
      PDF.addImage(FILEURI, 'PNG', 0, position, fileWidth, fileHeight);
      PDF.save('Prescription.pdf');
      this.showSpinner=false
     
    });
    // const doc = new jsPDF("p", "mm", "a4");
    // const source = document.getElementById("downloadPrescription");
    // doc.text("Test", 40, 20);
    // doc.setFontSize(8)
    // doc.html(source, {
    //   callback: function(pdf) {
    //     doc.output("dataurlnewwindow"); // preview pdf file when exported
    //   }
    // });
    
  }
  print(){
    window.print()
  }

}
