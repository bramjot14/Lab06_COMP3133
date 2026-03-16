class Customer {
    firstName: string;
    lastName: string;

    greeter(): void {
        console.log(`Hello, ${this.firstName} ${this.lastName}`);
    }
}

let customer = new Customer();
customer.firstName = "Bramjot";
customer.lastName = "Singh";
customer.greeter();