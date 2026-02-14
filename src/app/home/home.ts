import { Component } from '@angular/core';

import { Professionaldesign } from '../professionaldesign/professionaldesign';
import { Carousel } from '../testmonial/carousel';
import { Serviceheaderlink } from '../serviceheaderlink/serviceheaderlink';


@Component({
  selector: 'app-home',
  imports: [Carousel,Professionaldesign,Serviceheaderlink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
