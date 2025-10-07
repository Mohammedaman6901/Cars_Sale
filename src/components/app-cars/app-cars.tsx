import { Component, h, State } from '@stencil/core';

@Component({
  tag: 'app-cars',
  styleUrl: 'app-cars.css',
  shadow: true,
})
export class AppCars {
  @State() cars: any[] = [];
  @State() error: string = "";

  async componentWillLoad() {
    await this.fetchCarDetails();
  }

  async fetchCarDetails() {
    try {
      const token = localStorage.getItem('jwt'); 
     console.log('JWT token:', token);
      const response = await fetch(`http://localhost:8080/api/cars/aman`, {
        headers: { "Authorization": `Bearer ${token}` }
      });

      if (!response.ok) throw new Error("Cars not found or access denied!");

      this.cars = await response.json();
      this.error = "";
      
    } catch (err) {
      console.error(err);
      this.error = err.message;
    }
  }
async fetchCarDetailsCars(id: number) {
  try {
    const token = localStorage.getItem("jwt"); // correct key
    const response = await fetch(`http://localhost:8080/api/cars/${id}`, {
      headers: { "Authorization": `Bearer ${token}` }
    });

    if (!response.ok) throw new Error("Car not found or access denied!");

    const car = await response.json();


    window.dispatchEvent(new CustomEvent('showCarDetail', { detail: car }));

  } catch (err) {
    console.error(err);
    alert(err.message);
  }
}
  render() {
    return (
      <div class="cars-container">
        <h2>All Cars</h2>
        {this.error && <p style={{color: 'red'}}>{this.error}</p>}

        <div class="car-grid" >
          {this.cars.map(car => (
            // <div class="">
<div class="car-card" key={car.id} onClick={this.fetchCarDetailsCars.bind(this, car.id)}>
              <img src={car.url} alt={car.name} />
              <h3>{car.name}</h3>
              <p>Price: ${car.price.toLocaleString()}</p>
            </div>
            // </div>
          ))}
        </div>
      </div>
    );
  }
}
