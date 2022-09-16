import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-images',
  templateUrl: './images.component.html',
  styleUrls: ['./images.component.scss']
})
export class ImagesComponent implements OnInit {
  user: any;
  public formdata: FormGroup;
  formData: any;
  myFiles: any[] = [];


  constructor( private histservice: historyService) { }

  ngOnInit(): void {
    this.formdata= new FormGroup ({
      image : new FormControl()
    });
  }

//   uploadFile($event) {
//     console.log($event.target.files[0]); // outputs the first file
// }
uploadFile(event: any) {
  if (event.target.files) {
    let fileFormate = '';
    let fileformat = ['csv', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'gif', 'png'];
    for (var i = 0; i < event.target.files.length; i++) {
      // fileFormate = event.target.files[i].name.split('.')[1];
      let lastIndex = event.target.files[i].name.lastIndexOf('.');
      fileFormate = event.target.files[i].name.substring((lastIndex + 1), event.target.files[i].name.length);
      if (fileformat.includes(fileFormate)) {
        this.myFiles.push(<File>(event.target as HTMLInputElement).files[i]);
      }
    }
  }
}

SubmitData(data) {
  debugger;
  this.formData = new FormData();
  let obj = {
    'ID': ''
  }
  this.formData.append('data', JSON.stringify(obj));
  for (var i = 0; i < this.myFiles.length; i++) {
    this.formData.append("files[]", this.myFiles[i], this.myFiles[i].name);
  }
  this.histservice.submitServicePackageImage(this.formData).subscribe(response => {
    alert(response.msg);
  });
}

}
