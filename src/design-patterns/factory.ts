class Car {
  constructor() {
    console.log(`this vehicle's name is Car`);
  }
}

class Bike {
  constructor() {
    console.log(`this vehicle's name is Bike`);
  }
}

class GetVehicle {
  getVehicleName(type: string) {
    if (type === 'car') {
      return new Car();
    } else if (type === 'bike') {
      return new Bike();
    } else {
      throw new Error('Invalid vehicle type');
    }
  }
}

const myVehicle1 = new GetVehicle().getVehicleName('car');
const myVehicle2 = new GetVehicle().getVehicleName('bike');
//output:
// this vehicle's name is Car
// this vehicle's name is Bike

//Explanation:
// 1. The GetVehicle class has a method getVehicleName that takes a type parameter and returns an instance of the appropriate vehicle class.
// 2. The getVehicleName method checks the type parameter and returns an instance of the appropriate vehicle class.
// 3. The === operator checks if the two instances are the same object, which is true in this case.

// this design pattern is used to create an object of a class and return it.
//Creates objects without specifying the exact class of the object that will be created. The factory decides which class to instantiate.

//“Factory Pattern is like a wrapper (class or function) that decides which object/class to create based on some input conditions
//  — so that you don’t write new SomeClass() everywhere in your code.”

// ✅ Without Factory:
// const user = new AdminUser();   // You hardcode which class to instantiate
// ✅ With Factory:
// You centralize this creation logic in a single place:

// class UserFactory {
//   static createUser(type: 'admin' | 'guest' | 'regular'): User {
//     switch (type) {
//       case 'admin':
//         return new AdminUser();
//       case 'guest':
//         return new GuestUser();
//       case 'regular':
//         return new RegularUser();
//       default:
//         throw new Error('Invalid user type');
//     }
//   }
// }
