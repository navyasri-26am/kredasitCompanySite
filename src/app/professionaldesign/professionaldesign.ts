import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, effect, ElementRef, OnInit, signal, ViewChild } from '@angular/core';
import { event } from '@primeng/themes/aura/timeline';

@Component({
  selector: 'app-professionaldesign',
  imports: [CommonModule],
  templateUrl: './professionaldesign.html',
  styleUrl: './professionaldesign.css'
})
export class Professionaldesign implements OnInit,AfterViewInit{

  count=signal(0)


  constructor(){}

  images=[
    'portfolio-img-1.jpg',
    'portfolio-img-2.jpg',
    'portfolio-img-3.jpg',
    'portfolio-img-4.jpg',
  ]
  @ViewChild('track',{static:true}) trackRef!:ElementRef<HTMLDivElement>;
    sliderImages: string[] = [];

    intervalId:any;
     slideWidth = 0;
    speed=2000;
    transitionDuration =500;
    ngOnInit(): void {
      this.sliderImages= [...this.images, ...this.images.slice(0, 4)];
      this.startSlide();

      setInterval(()=>{
        if(this.count()==0){
          this.count.set(this.count()+1)
        }else if(this.count()==1){
          this.count.set(this.count()+1)
        }else if(this.count()==2){
          this.count.set(this.count()+1)
        }else{
          this.count.set(0)
        }
      },2000)
    }

    ngAfterViewInit(): void {
      const trackE1=this.trackRef.nativeElement;
      const firstChild=trackE1.querySelector('.slide');
      if(firstChild){
        this.slideWidth=firstChild.clientWidth;
      }
      
    }
    startSlide(){
      let index=0;
      const trackE1=this.trackRef.nativeElement;

      this.intervalId=setInterval(()=>{
        index++;
        trackE1.style.transition=`transform ${this.transitionDuration}ms ease-in-out`;
        trackE1.style.transform=`translateX(-${index*this.slideWidth}px)`;

        
      // when reaching near end (past original images), reset
      if (index >= this.images.length) {
        // after transition completes, reset without transition
        setTimeout(() => {
          trackE1.style.transition = 'none';
          index = 0;
          trackE1.style.transform = `translateX(0px)`;
        }, this.transitionDuration);
      }
      },this.speed)
    }
}
