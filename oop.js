class Car {
  constructor(model) {
    this.model = model;
    this.isRunning = false;
  }

  start() {
    if (!this.isRunning) {
      this.isRunning = true;
      console.log(`${this.model} запущено.`);
    } else {
      console.log(`${this.model} вже працює.`);
    }
  }

  stop() {
    if (this.isRunning) {
      this.isRunning = false;
      console.log(`${this.model} зупинено.`);
    } else {
      console.log(`${this.model} вже вимкнено.`);
    }
  }
}

const myCar = new Car("Toyota Supra");
myCar.start();
myCar.stop();
