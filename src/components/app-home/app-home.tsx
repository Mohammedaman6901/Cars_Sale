import { Component, h, Prop, State } from '@stencil/core';

@Component({
  tag: 'app-home',
  styleUrl: 'app-home.css',
  shadow: true,
})
export class AppHome {
  @Prop() val:boolean;
   @State() selectedCar: any = null; 
  @State() error: string = "";

  // @State() val: boolean = true;
  // @State() page: string = 'home';

  // navigate(page: string) {
  //   this.page = page;
  // }

  // componentWillLoad() {
  //   // This listener updates the button visibility reactively
  //   window.addEventListener('show', (e: any) => {
  //     this.val = e.detail.val; // @State is reactive → triggers re-render
  //     console.log('Val changed in AppHome:', this.val);
  //   });

  //   window.addEventListener('navigate', (e: any) => {
  //     this.navigate(e.detail);
  //   });
  // }


  
  cars = [
    {
      id: 1,
      name: "Honda Civic",
      price: 12000,
      url: "https://images.unsplash.com/photo-1594070319944-7c0cbebb6f58?w=600&auto=format&fit=crop&q=60"
    },
    {
      id: 2,
      name: "Toyota Corolla",
      price: 15000,
      url: "https://images.unsplash.com/photo-1638618164682-12b986ec2a75?w=600&auto=format&fit=crop&q=60"
    },
    {
      id: 3,
      name: "Hyundai Verna",
      price: 14000,
      url: "https://images.unsplash.com/photo-1633359064754-804ba55e733f?w=600&auto=format&fit=crop&q=60"
    },
    {
      id: 4,
      name: "Ford Mustang",
      price: 35000,
      url: "https://images.unsplash.com/photo-1612544448445-b8232cff3b6c?w=600&auto=format&fit=crop&q=60"
    },
    {
      id: 5,
      name: "BMW 3 Series",
      price: 42000,
      url: "https://images.unsplash.com/photo-1613027570801-5d2fe8f5e15d?w=600&auto=format&fit=crop&q=60"
    },
    {
      id: 6,
      name: "Audi A4",
      price: 45000,
      url: "https://images.unsplash.com/photo-1614328467603-0444b9fcfc47?w=600&auto=format&fit=crop&q=60"
    },
    {
      id: 7,
      name: "Mercedes C-Class",
      price: 48000,
      url: "https://images.unsplash.com/photo-1686562483617-3cf08d81e117?w=600&auto=format&fit=crop&q=60"
    },
    {
      id: 8,
      name: "Kia Seltos",
      price: 22000,
      url: "https://images.unsplash.com/photo-1658827049990-c03c2519cc4c?w=600&auto=format&fit=crop&q=60"
    },
    {
      id: 9,
      name: "Volkswagen Polo",
      price: 18000,
      url: "https://images.unsplash.com/photo-1683115918349-f0e74be62c30?w=600&auto=format&fit=crop&q=60"
    },
    {
      id: 10,
      name: "Maruti Suzuki Swift",
      price: 10000,
      url: "https://images.unsplash.com/photo-1663852408695-f57f4d75a536?w=600&auto=format&fit=crop&q=60"
    }
  ];

  //  async fetchCarDetails(id: number) {
  //   try {
  //     const res = await fetch(`http://localhost:8080/api/cars/${id}`, {
  //       method: "GET",
  //       headers: {
  //         "Content-Type": "application/json",
  //       }
  //     });

  //     if (!res.ok) throw new Error("Car not found!");
  //     const data = await res.json();
  //     this.selectedCar = data;
  //     this.error = "";
  //   } catch (err) {
  //     this.error = "Failed to load car details!";
  //     console.error(err);
  //   }
  // }
async fetchCarDetails(id: number) {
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
      <div class="home-container">
        <section class="hero">
          <h1>Welcome to AmanCars 🚗</h1>
          <p>Find your dream car, browse our collection, and get the best deals!</p>
        </section>

        {/* Featured Cars */}
        <section class="featured">
          <h2>Featured Cars</h2>
          <div class="car-grid">
            {this.cars.map(car => (
              <div class="car-card" onClick={() => this.fetchCarDetails(car.id)}>
                <img src={car.url} alt={car.name} />
                <h3>{car.name}</h3>
                <p>Price: ${car.price.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Car Details Section */}
        {this.selectedCar && (
          <section class="car-details">
            <h2>Car Details</h2>
            <img src={this.selectedCar.url} alt={this.selectedCar.name} />
            <h3>{this.selectedCar.name}</h3>
            <p>Price: ${this.selectedCar.price}</p>
            <p>Mileage: {this.selectedCar.mileage} kmpl</p>
            <p>Year: {this.selectedCar.year}</p>
            <p>Description: {this.selectedCar.description}</p>
          </section>
        )}

        {this.error && <p style={{ color: "red" }}>{this.error}</p>}
      </div>
    );
  }
}