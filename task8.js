// Task 1: Employee Age Calculator
let dob = new Date("2002-07-10");
let today = new Date();
let age = today.getFullYear() - dob.getFullYear();
console.log("Employee Age: " + age + " Years");


// Task 2: Online Appointment Scheduler
let data = new Date()
data.setFullYear(2027);
data.setMonth(11)
data.setDate(15)
data.setHours(10)
data.setMinutes(30)
console.log(data)


// Task 3: Multi-Country Meeting Time
let data1 = new Date();
let indiaTime = today.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata"
});
let yorkTime = today.toLocaleString("en-US", {
    timeZone: "America/New_York"
});
let tokyoTime = today.toLocaleString("en-JP", {
    timeZone: "Asia/Tokyo"
});
console.log("India Time:", indiaTime);
console.log("New York Time:", yorkTime);
console.log("Tokyo Time:", tokyoTime);


// Task 4: Product Warranty Expiry
let purchaseDate = new Date();
let warrantyExpiry = new Date(purchaseDate);
warrantyExpiry.setFullYear(warrantyExpiry.getFullYear() + 2);
console.log("Purchase Date:", purchaseDate.toDateString());
console.log("Warranty Expiry:", warrantyExpiry.toDateString());


// Task 5: Digital Clock
let data2 = new Date()
setInterval(() => {
    let clock = new Date()
    console.log(clock.toLocaleTimeString());
    
},1000)








