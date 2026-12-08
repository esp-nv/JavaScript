class Vehicle {
  constructor(type, model, parts, fuel) {
    this.type = type;
    this.model = model;
    this.parts = {
      ...parts,
      quality: parts.engine * parts.power,
    };
    this.fuel = fuel;
  }

  drive(fuelLoss) {
    this.fuel -= fuelLoss;
  }
}

// Примерен тест:
const parts = { engine: 6, power: 100 };
const vehicle = new Vehicle("a", "b", parts, 200);
vehicle.drive(100);
console.log(vehicle.fuel);          // 100
console.log(vehicle.parts.quality); // 600
