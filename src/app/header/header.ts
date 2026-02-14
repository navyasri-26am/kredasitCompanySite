import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';



@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  navOpen=false;
  activeBtn: number = 1;  // default active

  // method to set active
  setActive(btnNum: number) {
    this.activeBtn = btnNum;
  }
  open(){
    this.navOpen=!this.navOpen;
  }
}
