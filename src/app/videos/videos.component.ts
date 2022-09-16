import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-videos',
  templateUrl: './videos.component.html',
  styleUrls: ['./videos.component.scss']
})
export class VideosComponent implements OnInit {

  public forms: any[] = [];

  constructor() { }

  ngOnInit(): void {
    this.forms.push([
      {
        "type": "text",
        "name": "phone",
        "formControlName": "phone",
        "label": " ",
        "align": null,
        "value": "",
        "placeholder":"Not Available",
        "className": "col-sm-12"
      }
    ])
  }
}
