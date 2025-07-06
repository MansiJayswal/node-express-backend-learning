class Singleton {
  private static instance: Singleton;
  private constructor() {}

  public static getInstance(): Singleton {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }
}

const singleton1 = Singleton.getInstance();
const singleton2 = Singleton.getInstance();

console.log(singleton1 === singleton2);

// Explanation:
// 1. The Singleton class has a private static instance property that holds the single instance of the class.
// 2. The constructor is private to prevent direct instantiation of the class.
// 3. The static getInstance method checks if an instance already exists. If not, it creates one and stores it in the instance property.
// 4. Subsequent calls to getInstance return the same instance, ensuring that only one instance of the class is created.
// 5. The === operator checks if the two instances are the same object, which is true in this case.

// this design pattern is used to ensure that only one instance of a class is created and used throughout the application.
// it is used to prevent the creation of multiple instances of a class and to ensure that the same instance is used throughout the application.
