import { Component, h, State } from '@stencil/core';

@Component({
  tag: 'app-root',
  styleUrl: 'app-root.css',
  shadow: true,
})
export class AppRoot {
  @State() var:boolean=true;
  @State() page: string = 'home'; // default page
  @State() selectedCar: any = null;

  navigate(page: string) {
    this.page = page;
  }
  show(var1:boolean){
this.var=var1;
  }

 componentWillLoad() {
  window.addEventListener('show', (e: any) => {
    this.show(e.detail.val);
  });

  window.addEventListener('navigate', (e: any) => {
    this.navigate(e.detail);
  });
   window.addEventListener('showCarDetail', (e: any) => {
    this.selectedCar = e.detail;   // car object from backend
// console.log({ selectedCar: this.selectedCar });
    this.page = 'car-detail';      // switch to car-detail page
  });
  if (localStorage.getItem("jwt")) {
  this.var = false;
}
}



  render() {
    return (
      <div>
        {/* Navbar */}
        <nav class="navbar">
          <div class="logo">AmanCars</div>
          <div class="nav-links">
            <button onClick={() => this.navigate('home')}>Home</button>
            <button onClick={() => this.navigate('cars')}>Cars</button>
            <button onClick={() => this.navigate('contact')}>Contact</button>
           

           {this.var && (
    <button onClick={() => this.navigate('auth')}>Login / Register</button>
  )}
          </div>
        </nav>
        {this.page === 'home' && <app-home val={this.var} />}
        {this.page === 'cars' && <app-cars/>}
        {this.page === 'contact' && <app-contact />}
        {this.page === 'auth' && <app-auth />}
        {this.page === 'car-detail' && <app-car-detail car={this.selectedCar} />}
      </div>
    );
  }
}
