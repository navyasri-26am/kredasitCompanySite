import { Routes } from '@angular/router';
import { Header } from './header/header';
import { Home } from './home/home';
import { Aboutus } from './aboutus/aboutus';
import { Carousel } from './testmonial/carousel';
import { Professionaldesign } from './professionaldesign/professionaldesign';
import { Component } from '@angular/core';
import { Footer } from './footer/footer';
import { Serviceheaderlink } from './serviceheaderlink/serviceheaderlink';
import { ServiceTypeheader } from './service-typeheader/service-typeheader';
import { Technology } from './technology/technology';
import { Careers } from './careers/careers';
import { Contactus } from './contactus/contactus';
import { Login } from './login/login';
import { Bderegister } from './bderegister/bderegister';



export const routes: Routes = [
    {path:'header',component:Header},
    {path:'carousel',component:Carousel},
    {path:'aboutus',component:Aboutus},
    {path:'',component:Home},
    {path:'professionaldesign',component:Professionaldesign},
    {path:'footer',component:Footer},
    {path:'serviceheader',component:Serviceheaderlink},
    {path:'serviceTypeheader',component:ServiceTypeheader},
    {path:'technology',component:Technology},
    {path:'careers',component:Careers},
    {path:'contactus',component:Contactus},
    {path:'login',component:Login},
    {path:'bdeRegister',component:Bderegister}
];
