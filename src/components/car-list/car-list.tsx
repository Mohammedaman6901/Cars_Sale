import { Component, h } from '@stencil/core';

@Component({
  tag: 'car-list',
  styleUrl: 'car-list.css',
  shadow: true,
})
export class CarList {
   cars = [
  { id: 1, name: "Honda Civic", brand: "Honda", price: 12000, url: "https://upload.wikimedia.org/wikipedia/commons/0/0e/2017_Honda_Civic_SR_VTEC_CVT_1.0_Front.jpg" },
  { id: 2, name: "Toyota Corolla", brand: "Toyota", price: 15000, url: "https://upload.wikimedia.org/wikipedia/commons/7/7d/2019_Toyota_Corolla_Icon_Tech_VVT-i_HEV_CVT_1.8_Front.jpg" },
  { id: 3, name: "Hyundai Verna", brand: "Hyundai", price: 14000, url: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/139321/verna-exterior-right-front-three-quarter.jpeg" },
  { id: 4, name: "Maruti Suzuki Swift", brand: "Maruti Suzuki", price: 10000, url: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/133553/swift-exterior-right-front-three-quarter.jpeg" },
  { id: 5, name: "Tata Nexon", brand: "Tata", price: 16000, url: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/138641/nexon-exterior-right-front-three-quarter.jpeg" },
  { id: 6, name: "Kia Seltos", brand: "Kia", price: 18000, url: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/141633/seltos-exterior-right-front-three-quarter.jpeg" },
  { id: 7, name: "Mahindra Thar", brand: "Mahindra", price: 20000, url: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/39009/thar-exterior-right-front-three-quarter.jpeg" },
  { id: 8, name: "Hyundai Creta", brand: "Hyundai", price: 17000, url: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/141631/creta-exterior-right-front-three-quarter.jpeg" },
  { id: 9, name: "Maruti Baleno", brand: "Maruti Suzuki", price: 12000, url: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/140881/baleno-exterior-right-front-three-quarter.jpeg" },
  { id: 10, name: "Honda City", brand: "Honda", price: 19000, url: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/140419/city-exterior-right-front-three-quarter.jpeg" },
  { id: 11, name: "Skoda Slavia", brand: "Skoda", price: 21000, url: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/121383/slavia-exterior-right-front-three-quarter.jpeg" },
  { id: 12, name: "Volkswagen Virtus", brand: "Volkswagen", price: 22000, url: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/113655/virtus-exterior-right-front-three-quarter.jpeg" },
  { id: 13, name: "Toyota Fortuner", brand: "Toyota", price: 35000, url: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/38745/fortuner-exterior-right-front-three-quarter.jpeg" }
];


  render() {
    return (
      <div class="grid">
        {this.cars.map(car => (
          <car-card
            name={car.name}
            brand={car.brand}
            price={car.price}
            imageUrl={car.url}
          ></car-card>
        ))}
      </div>
    );
  }
}
