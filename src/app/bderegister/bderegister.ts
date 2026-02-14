// // import { Component, effect, OnInit, signal } from '@angular/core';
// // import { FormBuilder, FormGroup, FormsModule,ReactiveFormsModule, Validators } from '@angular/forms';
// // import { Bderegisterservice } from '../services/bdeRegister/bderegisterservice';
// // import { CommonModule, NgFor } from '@angular/common';

// // @Component({
// //   selector: 'app-bderegister',
// //   imports: [ReactiveFormsModule,CommonModule,FormsModule,NgFor],
// //   templateUrl: './bderegister.html',
// //   styleUrl: './bderegister.css'
// // })
// // export class Bderegister implements OnInit {
// //  responseMessage = signal('');
// //   bdeCode = signal('');
// //   bdeForm: FormGroup;

// //   pincode = signal('')
// //   selectedStateSignal=signal('')

// //   allpincodes:any[]=[]
// //   pincodestate=''

// //   allDistricts:any[]=[]

// //   selectedDistrict=''

// //   showMoreControls=''


// //   constructor(private bdeService: Bderegisterservice, private fb: FormBuilder) {  
// //     this.bdeForm = this.fb.group({
// //       UserName: ['', Validators.required],
// //       Password: ['', Validators.required],
// //       FirstName: ['', Validators.required],
// //       LastName: ['', Validators.required],
// //       MiddleName: [''],
// //       MobileNumber: ['', Validators.required],
// //       Email: ['', [Validators.required, Validators.email]],
// //       AadharNumber: ['', Validators.required],
// //       AadharCopy: [''],
// //       Pannumber: ['', Validators.required],
// //       PanCopy: [''],
// //       Address: ['', Validators.required],
// //       PinCode: ['', Validators.required],
// //       Area: ['', Validators.required],
// //       State: ['', Validators.required],
// //       District: ['', Validators.required],
// //       Dob: ['', Validators.required],
// //       RefferedByBdecode: [''],
// //       ParentFreelancerId:[''],
// //       terms: [false]
// //     });

// //     effect(()=>{
// //       if(this.pincode().length === 6){
// //         console.log(this.pincode().length)
// //         this.getpincode()
// //         if(this.selectedStateSignal()){
// //           if(this.pincodestate == this.selectedStateSignal()){
// //             this.getdistrict()
// //           }else{
// //             alert('please select the state according to the entered pincode')
// //           }
// //         }
// //       }

// //     })
// //   }
// //   accept() {
// //     this.bdeForm.get('terms')?.setValue(true);
// //     this.bdeForm.get('terms')?.markAsDirty(); 
// //   }
// //   submitForm() {
// //     // debugger
// //     // if(this.bdeForm.valid){
// //     //   debugger
// //     //   this.bdeService.registerBde(this.bdeForm.value).subscribe({
// //     //     next:(res:any)=>{
// //     //       debugger
// //     //         this.responseMessage.set(res.message);
// //     //       this.bdeCode.set(res.bdeCode);
// //     //       console.log('BDE Registered:', res);
// //     //     },
// //     //      error: (err) => {
// //     //       debugger
// //     //       console.error('Error:', err);
// //     //       this.responseMessage.set('Registration failed');
// //     //       this.bdeCode.set('');
// //     //     }
// //     //   });
// //     // }
// //     // else {
// //     //   debugger
// //     //   this.responseMessage.set('Please fill all required fields');
// //     //   this.bdeCode.set('');
// //     // }
// //   }

// //   ngOnInit(): void {
// // }



// //   getpincode(){
// //     this.bdeService.getpin(this.pincode).subscribe({
// //       next:(res:any)=>{
// //         console.log(res)
// //         this.allpincodes = res[0]?.PostOffice || [];
// //         this.pincodestate =this.allpincodes[0]?.State || ''
// //         console.log(this.allpincodes)
// //       },error:(err)=>{
// //         console.log(err)
// //       }
// //     })
// //   }

// //   getdistrict(){
// //     this.bdeService.getdist(this.selectedStateSignal()).subscribe({
// //       next:(res:any)=>{
// //         this.allDistricts=res
// //         console.log(res)
// //       },error:(err)=>{

// //       }
// //     })
// //   }

// // }


// // import { Component, effect, OnInit, signal } from '@angular/core';
// // import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
// // import { Bderegisterservice } from '../services/bdeRegister/bderegisterservice';
// // import { CommonModule, NgFor } from '@angular/common';

// // @Component({
// //   selector: 'app-bderegister',
// //   imports: [ReactiveFormsModule,CommonModule,FormsModule,NgFor],
// //   templateUrl: './bderegister.html',
// //   styleUrls: ['./bderegister.css']
// // })
// // export class Bderegister implements OnInit {

// //   responseMessage = signal('');
// //   bdeCode = signal('');
// //   bdeForm: FormGroup;
// //   pin=signal('')

// //   allpincodes: any[] = [];
// //   pincodestate = '';
// //   allDistricts: any[] = [];
// //   states = ['Andhra Pradesh', 'Telangana', 'Tamil Nadu', 'Kerala', 'Karnataka'];

// //   constructor(private bdeService: Bderegisterservice, private fb: FormBuilder) {
// //     this.bdeForm = this.fb.group({
// //       UserName: ['', Validators.required],
// //       Password: ['', Validators.required],
// //       FirstName: ['', Validators.required],
// //       LastName: ['', Validators.required],
// //       MiddleName: [''],
// //       MobileNumber: ['', Validators.required],
// //       Email: ['', [Validators.required, Validators.email]],
// //       AadharNumber: ['', Validators.required],
// //       AadharCopy: [''],
// //       Pannumber: ['', Validators.required],
// //       PanCopy: [''],
// //       Address: ['', Validators.required],
// //       PinCode: ['', Validators.required],
// //       Area: ['', Validators.required],
// //       State: ['', Validators.required],
// //       District: ['', Validators.required],
// //       Dob: ['', Validators.required],
// //       RefferedByBdecode: [''],
// //       ParentFreelancerId:[''],
// //       terms: [false, Validators.requiredTrue]
// //     });

// //     effect(() => {
// //       this.pin.set(this.bdeForm.get('PinCode')?.value)
// //       const state = this.bdeForm.get('State')?.value;

// //       console.log(this.pin())
// //       if (this.pin() && this.pin().length === 6) this.getpincode(this.pin());
// //       if (this.pin() && state && this.pincodestate === state) this.getdistrict(state);
// //     });
// //   }

// //   ngOnInit(): void {}

// //   submitForm() {
// //     if (this.bdeForm.valid) {
// //       this.bdeService.registerBde(this.bdeForm.value).subscribe({
// //         next: (res: any) => {
// //           this.responseMessage.set(res.message);
// //           this.bdeCode.set(res.bdeCode);
// //         },
// //         error: (err) => {
// //           console.error(err);
// //           this.responseMessage.set('Registration failed');
// //           this.bdeCode.set('');
// //         }
// //       });
// //     } else {
// //       this.responseMessage.set('Please fill all required fields correctly.');
// //       this.bdeCode.set('');
// //       this.bdeForm.markAllAsTouched();
// //     }
// //   }

// //   onFileChange(event: any, controlName: string) {
// //     const file = event.target.files[0];
// //     if (file) this.bdeForm.get(controlName)?.setValue(file);
// //   }

// //   getpincode(pin: string) {
// //     this.bdeService.getpin(pin).subscribe({
// //       next: (res: any) => {
// //         this.allpincodes = res[0]?.PostOffice || [];
// //         this.pincodestate = this.allpincodes[0]?.State || '';
// //       },
// //       error: (err) => console.error(err)
// //     });
// //   }

// //   getdistrict(state: string) {
// //     this.bdeService.getdist(state).subscribe({
// //       next: (res: any) => this.allDistricts = res,
// //       error: (err) => console.error(err)
// //     });
// //   }

// //   accept() {
// //     this.bdeForm.get('terms')?.setValue(true);
// //   }
// // }



// import { Component, OnInit, signal } from '@angular/core';
// import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
// import { Bderegisterservice } from '../services/bdeRegister/bderegisterservice';
// import { CommonModule, NgFor } from '@angular/common';

// @Component({
//   selector: 'app-bderegister',
//   imports: [ReactiveFormsModule, CommonModule, FormsModule],
//   templateUrl: './bderegister.html',
//   styleUrls: ['./bderegister.css']
// })
// export class Bderegister implements OnInit {

//   responseMessage = signal('');
//   bdeCode = signal('');
//   pin = signal('');

//   bdeForm: FormGroup;

 
//   district=''

//   allpincodes=signal<any[]>([])
//   pincodestate = '';
//   allDistricts=signal<any[]>([]);
//   states = ['Andhra Pradesh', 'Telangana', 'Tamil Nadu', 'Kerala', 'Karnataka'];

//   constructor(private bdeService: Bderegisterservice, private fb: FormBuilder) {
//     // Initialize form
//     this.bdeForm = this.fb.group({
//       UserName: ['', Validators.required],
//       Password: ['', Validators.required],
//       FirstName: ['', Validators.required],
//       LastName: ['', Validators.required],
//       MiddleName: [''],
//       MobileNumber: ['', Validators.required],
//       Email: ['', [Validators.required, Validators.email]],
//       AadharNumber: ['', Validators.required],
//       AadharCopy: [''],
//       Pannumber: ['', Validators.required],
//       PanCopy: [''],
//       Address: ['', Validators.required],
//       PinCode: ['', Validators.required],
//       Area: ['', Validators.required],
//       State: ['', Validators.required],
//       District: ['', Validators.required],
//       Dob: ['', Validators.required],
//       RefferedByBdecode: [''],
//       ParentFreelancerId: [''],
//       terms: [false, Validators.requiredTrue]
//     });

//     // Subscribe to PinCode changes
//     this.bdeForm.get('PinCode')?.valueChanges.subscribe((pin: string) => {
//       this.pin.set(pin);

//       if (pin?.length === 6) {
//         this.getpincode(pin)
//       }

//       const state = this.bdeForm.get('State')?.value;
//       if (pin?.length === 6 && state && this.pincodestate === state) {
//         this.getdistrict(state)
//       }
//     });

//     this.bdeForm.get('State')?.valueChanges.subscribe((state: string) => {
//       const pin = this.allpincodes()[0]?.State;

//       console.log(pin)
//       if (this.pincodestate === state) {
//         this.getdistrict(state)
//         alert(state)
//       }
//     });
//   }

//   ngOnInit(): void {}

//   submitForm() {
//     console.log(this.bdeForm.value)
//     if (this.bdeForm.valid) {
//       // this.bdeService.registerBde(this.bdeForm.value).subscribe({
//       //   next: (res: any) => {
//       //     this.responseMessage.set(res.message);
//       //     this.bdeCode.set(res.bdeCode);
//       //     console.log('BDE Registered:', res);
//       //   },
//       //   error: (err) => {
//       //     console.error(err);
//       //     this.responseMessage.set('Registration failed');
//       //     this.bdeCode.set('');
//       //   }
//       // });

      
//     } else {
//       this.responseMessage.set('Please fill all required fields correctly.');
//       this.bdeCode.set('');
//       this.bdeForm.markAllAsTouched();
//     }
//   }

//   onFileChange(event: any, controlName: string) {
//     const file = event.target.files[0];
//     if (file) this.bdeForm.get(controlName)?.setValue(file);
//   }

//   getpincode(pin: string) {
//     this.bdeService.getpin(pin).subscribe({
//       next:(res:any)=>{
//         this.allpincodes.set(res[0]?.PostOffice || []);
//         this.pincodestate = this.allpincodes()[0]?.State || '';
//         this.district =this.allpincodes()[0]?.District || '';
//         console.log('Pincodes fetched:', this.allpincodes());
//       },error:(err)=>{
//         console.log(err)
//       }
//     })

//   }

//   getdistrict(state: string) {
//     this.bdeService.getdist(state).subscribe({
//       next: (res: any) => {
//         this.allDistricts.set(res);
//         console.log('Districts fetched:', res);
//       },
//       error: (err) => console.error(err)
//     });
//   }

//   accept() {
//     this.bdeForm.get('terms')?.setValue(true);
//   }
// }


import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Bderegisterservice } from '../services/bdeRegister/bderegisterservice';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-bderegister',
  imports: [ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './bderegister.html',
  styleUrls: ['./bderegister.css'],
  providers: [DatePipe]
})
export class Bderegister implements OnInit {

  responseMessage = signal('');
  bdeCode = signal('');
  pin = signal('');

  bdeForm: FormGroup;

  allpincodes = signal<any[]>([]);
  pincodestate = '';
  district = '';
  allDistricts = signal<any[]>([]);

  constructor(private bdeService: Bderegisterservice, private fb: FormBuilder, private datePipe: DatePipe) {
    // Initialize form
    this.bdeForm = this.fb.group({
      UserName: ['', Validators.required],
      Password: ['', Validators.required],
      FirstName: ['', Validators.required],
      LastName: ['', Validators.required],
      MiddleName: [''],
      MobileNumber: ['', Validators.required],
      Email: ['', [Validators.required, Validators.email]],
      AadharNumber: ['', Validators.required],
      AadharCopy: [''],
      Pannumber: ['', Validators.required],
      PanCopy: [''],
      Address: ['', Validators.required],
      PinCode: ['', Validators.required],
      Area: ['', Validators.required],
      State: ['', Validators.required],
      District: ['', Validators.required],
      Dob: ['', Validators.required],
      RefferedByBdecode: [''],
      ParentFreelancerId: [''],
      terms: [false, Validators.requiredTrue]
    });

    // Watch PinCode changes
    this.bdeForm.get('PinCode')?.valueChanges.subscribe((pin: string) => {
      this.pin.set(pin);

      if (pin?.length === 6) {
        this.getpincode(pin);
      } else {
        // Clear state & district if pincode is invalid
        this.bdeForm.patchValue({ State: '', District: '' });
      }
    });
  }

  ngOnInit(): void {}

  submitForm() {
    
    debugger
    if (this.bdeForm.valid) {

      let formValue = { ...this.bdeForm.value }

      formValue.Dob = this.datePipe.transform(formValue.Dob, 'yyyy/MM/dd');
      this.bdeService.registerBde(formValue).subscribe({
        next: (res: any) => {
          this.responseMessage.set(res.message);
          this.bdeCode.set(res.bdeCode);
          console.log('BDE Registered:', res);
        },
        error: (err) => {
          console.error(err);
          this.responseMessage.set('Registration failed');
          this.bdeCode.set('');
        }
      });
    
    
      console.log('Form submitted:', formValue);
    } else {
      this.responseMessage.set('Please fill all required fields correctly.');
      this.bdeCode.set('');
      this.bdeForm.markAllAsTouched();
    }
  }

  onFileChange(event: any, controlName: string) {
    const file = event.target.files[0];
    if (file) this.bdeForm.get(controlName)?.setValue(file);
  }

  getpincode(pin: string) {
    this.bdeService.getpin(pin).subscribe({
      next: (res: any) => {
        this.allpincodes.set(res[0]?.PostOffice || []);
        this.pincodestate = this.allpincodes()[0]?.State || '';
        this.district = this.allpincodes()[0]?.District || '';

        // ✅ Patch values into form controls
        this.bdeForm.patchValue({
          State: this.pincodestate,
          District: this.district
        });

        console.log('Pincode data:', this.allpincodes());
      },
      error: (err) => console.error(err)
    });
  }

  getdistrict(state: string) {
    this.bdeService.getdist(state).subscribe({
      next: (res: any) => {
        this.allDistricts.set(res);
        console.log('Districts fetched:', res);
      },
      error: (err) => console.error(err)
    });
  }

  accept() {
    this.bdeForm.get('terms')?.setValue(true);
  }
}
