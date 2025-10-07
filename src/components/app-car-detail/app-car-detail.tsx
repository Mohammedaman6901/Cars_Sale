import { Component, h, Prop } from '@stencil/core';

@Component({
  tag: 'app-car-detail',
  styleUrl: 'app-car-detail.css',
  shadow: true,
})
export class AppCarDetail {
  @Prop() car: any;

  render() {
    if (!this.car) return <p>No car selected</p>;
    
   
    return (
      
      <div class="car-detail">
        <h2>{this.car.name}</h2>
        
        <p>Brand: {this.car.brand}</p>
        <p>Price: ${this.car.price}</p>
        <p>Mileage: {this.car.mileage} kmpl</p>
        <p>Year: {this.car.year}</p>
        <p>Description: {this.car.description}</p>
        
         <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consectetur culpa eum nemo dolore voluptate hic tempore sint distinctio voluptatem exercitationem nulla, possimus quam, dolores unde amet velit? Veniam eveniet esse provident sit possimus cum maiores, et quos vero laboriosam, unde expedita est! Reiciendis ullam, asperiores error sequi totam, necessitatibus qui officiis aliquam ratione non esse vero? Sit deleniti natus vero nisi! Eius necessitatibus natus velit recusandae porro, sit hic perspiciatis nihil omnis quidem! Iure, delectus unde est iste ad beatae aspernatur consectetur corrupti quo dolor quas ipsa eveniet. Qui aliquam perspiciatis temporibus sequi impedit doloribus dolore, aliquid, assumenda culpa alias maxime obcaecati sapiente blanditiis. Alias, similique. Commodi itaque quod nisi possimus! Illum, illo amet, beatae odio quod soluta, voluptate animi praesentium adipisci perspiciatis quisquam minima sit assumenda deleniti vel doloremque nemo obcaecati quo quam debitis corporis architecto magni. Repudiandae laborum corporis voluptatibus facere! Mollitia laudantium consequatur ad nam aspernatur ea eius, vero hic quibusdam nihil quaerat natus eveniet, laborum rem dolore totam voluptates quas, nisi adipisci accusamus voluptatibus. Dolore rem alias aliquam iste mollitia consectetur neque cupiditate unde sequi!</p>
        <img src={this.car.url} alt={this.car.name} />
       
      </div>
    );
  }
}
