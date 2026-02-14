import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-carousel',
  imports: [CommonModule,RouterLink],
  templateUrl: './carousel.html',
  styleUrl: './carousel.css'
})
export class Carousel {


  // images1 = signal<{ src: SafeUrl, url: string }[]>([]);
  // isloading = signal(true);
  // http = inject(HttpClient);

  // constructor(private sanitizer: DomSanitizer) {}

  // ngOnInit(): void {
  //   this.http.get<any[]>('https://fashque.kredasit.com/api/AdminContent/get-hero-images')
  //     .subscribe(res => {
  //       const formattedImages = res.map(item => ({
  //         src: this.sanitizer.bypassSecurityTrustUrl('data:image/jpeg;base64,' + item.base64),
  //         url: item.merchantUrl ? `https://${item.merchantUrl}` : '#'
  //       }));

  //       this.images1.set(formattedImages);
  //       this.isloading.set(false);

  //      // console.log('Formatted Images:', this.images1());
  //     }, err => {
  //       // console.error('Error loading hero images', err);
  //       this.isloading.set(false);
  //     });
  // }

  
}
