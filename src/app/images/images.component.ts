import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-images',
  templateUrl: './images.component.html',
  styleUrls: ['./images.component.scss']
})
export class ImagesComponent implements OnInit {
  user: any;

  constructor() { }

  ngOnInit(): void {
  }

  uploadFile($event) {
    console.log($event.target.files[0]); // outputs the first file
}

}
