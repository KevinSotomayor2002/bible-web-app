import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-orthodox-home',
  templateUrl: './orthodox-home.component.html',
  styleUrls: ['./orthodox-home.component.css']
})
export class OrthodoxHomeComponent implements OnInit {
  currentDate: Date = new Date();

  constructor() { }

  ngOnInit(): void {
  }

}
