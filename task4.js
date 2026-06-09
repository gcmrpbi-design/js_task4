//task1:  Age Category Finder
 
let age = Number(prompt("Enter your age:"));
 
if (age >= 0 && age <= 12) {
    console.log("Child");
} else if (age >= 13 && age <= 19) {
    console.log("Teenager");
} else if (age >= 20 && age <= 59) {
    console.log("Adult");
} else if (age >= 60) {
    console.log("Senior Citizen");
} else {
    console.log("Invalid age");
}
//output:
 
// * Input: `17` → `Teenager`
// * Input: `35` → `Adult`
// * Input: `65` → `Senior Citizen`
 
//task2:  Salary Hike Calculator
 
let salary = Number(prompt("Enter your salary:"));
let hikePercent;
let newSalary;
 
if (salary < 20000) {
    hikePercent = 20;
} else if (salary >= 20000 && salary <= 50000) {
    hikePercent = 10;
} else {
    hikePercent = 5;
}
 
newSalary = salary + (salary * hikePercent / 100);
 
console.log("Hike Percentage: " + hikePercent + "%");
console.log("New Salary: " + newSalary);
 
//output:Salary = 15000 → Hike = 20% → New Salary = 18000
//Salary = 30000 → Hike = 10% → New Salary = 33000
//Salary = 60000 → Hike = 5% → New Salary = 63000
 
//task3: Electricity Department//
 
let units = Number(prompt("Enter units consumed:"));
let rate;
let bill;
 
if (units <= 100) {
    rate = 5;
} else if (units <= 200) {
    rate = 7;
} else {
    rate = 10;
}
 
bill = units * rate;
 
console.log("Rate per Unit: ₹" + rate);
console.log("Total Electricity Bill: ₹" + bill);
 
//output :Units = 80 → Rate = ₹5 → Bill = ₹400
//Units = 150 → Rate = ₹7 → Bill = ₹1050
//Units = 250 → Rate = ₹10 → Bill = ₹2500   
 
//task4:  Simple ATM
 
let balance = 10000;
let withdrawalAmount = Number(prompt("Enter withdrawal amount:"));
 
if (withdrawalAmount <= balance) {
    balance = balance - withdrawalAmount;
    console.log("Withdrawal Successful");
    console.log("Remaining Balance: ₹" + balance);
} else {
    console.log("Insufficient Funds");
}
 
//output :Balance = 10000, Withdrawal Amount = 3000 → Withdrawal Successful, Remaining Balance = 7000
//Balance = 10000, Withdrawal Amount = 12000 → Insufficient Funds
 
//task5: Login Validation
 
let username = prompt("Enter username:");
let password = prompt("Enter password:");
 
if (username === "admin" && password === "12345") {
    console.log("Login Successful");
} else {
    console.log("Invalid Username or Password");
}
 
//Output:Example 1:
 
// Username: admin
// Password: 12345
 
// Output:
 
// Login Successful
 
// Example 2:
 
// Username: hari
// Password: 12345
 
// Output:Invalid Username or Password
 
//Task 6: Mobile Recharge Offer
 
let rechargeAmount = Number(prompt("Enter recharge amount:"));
 
if (rechargeAmount >= 499) {
    console.log("Netflix Offer");
} else if (rechargeAmount >= 299) {
    console.log("2GB Extra Data");
} else {
    console.log("No Offer");
}
//output :Recharge Amount = 600 → Netflix Offer
//Recharge Amount = 399 → 2GB Extra Data
//Recharge Amount = 199 → No Offer  
 
//Task 7: Traffic Signal System
 
let color = prompt("Enter signal color (Red, Yellow, Green):");
 
switch (color.toLowerCase()) {
    case "red":
        console.log("Stop");
        break;
 
    case "yellow":
        console.log("Ready");
        break;
 
    case "green":
        console.log("Go");
        break;
 
    default:
        console.log("Invalid Signal Color");
}
 
//output :Input: Red → Stop
// Input: Yellow → Ready
// Input: Green → Go
// Input: Blue → Invalid Signal Color
 
//Task 8: Employee Attendance
 
let workingDays = Number(prompt("Enter total working days:"));
let presentDays = Number(prompt("Enter present days:"));
 
let attendancePercentage = (presentDays / workingDays) * 100;
 
console.log("Attendance Percentage: " + attendancePercentage.toFixed(2) + "%");
 
if (attendancePercentage >= 75) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}
//output:Example 1:
 
// Working Days = 30
// Present Days = 25
 
// Output:
 
// Attendance Percentage: 83.33%
// Eligible
 
// Example 2:
 
// Working Days = 30
// Present Days = 20
 
// Output:
 
// Attendance Percentage: 66.67%
// Not Eligible
 
//Task 9: Bus Ticket Booking
 
let ticketPrice = 500;
let numberOfTickets = Number(prompt("Enter number of tickets:"));
 
let totalAmount = ticketPrice * numberOfTickets;
let gst = totalAmount * 0.05;
let finalAmount = totalAmount + gst;
 
console.log("Total Amount: ₹" + totalAmount);
console.log("GST (5%): ₹" + gst);
console.log("Final Amount: ₹" + finalAmount);
 
//output:Example:
 
// Number of Tickets = 3
 
// Output:
 
// Total Amount: ₹1500
// GST (5%): ₹75
// Final Amount: ₹1575
 
//Task 10: Restaurant Bill
 
let foodCost = Number(prompt("Enter food cost:"));
let discount = 0;
let finalBill;
 
if (foodCost > 2000) {
    discount = foodCost * 0.10; // 10% discount
}
 
finalBill = foodCost - discount;
 
console.log("Food Cost: ₹" + foodCost);
console.log("Discount: ₹" + discount);
console.log("Final Bill: ₹" + finalBill);
 
//output:Example 1:
 
//Food Cost = 2500
 
//Output:
 
//Food Cost: ₹2500
//Discount: ₹250
//Final Bill: ₹2250
 
//Example 2:
 
//Food Cost = 1800
 
//Output:
 
//Food Cost: ₹1800
//Discount: ₹0
//Final Bill: ₹1800
 
//Task 11: Police Recruitment
 
let age1 = Number(prompt("Enter age:"));
let height = Number(prompt("Enter height (cm):"));
let weight = Number(prompt("Enter weight (kg):"));
 
if (age1 >= 18) {
    if (height >= 160) {
        if (weight >= 55) {
            console.log("Selected for Police Recruitment");
        } else {
            console.log("Rejected: Weight should be at least 55 kg");
        }
    } else {
        console.log("Rejected: Height should be at least 160 cm");
    }
} else {
    console.log("Rejected: Age should be at least 18 years");
}
 
//output:Example 1:
 
// Age = 20
// Height = 165
// Weight = 60
 
// Output:
 
// Selected for Police Recruitment
 
// Example 2:
 
// Age = 17
// Height = 170
// Weight = 60
 
// Output:
 
// Rejected: Age should be at least 18 years
 
//Task 12: Student Result
 
let sub1 = Number(prompt("Enter Subject 1 Marks:"));
let sub2 = Number(prompt("Enter Subject 2 Marks:"));
let sub3 = Number(prompt("Enter Subject 3 Marks:"));
let sub4 = Number(prompt("Enter Subject 4 Marks:"));
let sub5 = Number(prompt("Enter Subject 5 Marks:"));
 
let total = sub1 + sub2 + sub3 + sub4 + sub5;
let percentage = total / 5;
let grade;
 
if (percentage >= 90) {
    grade = "A+";
} else if (percentage >= 80) {
    grade = "A";
} else if (percentage >= 70) {
    grade = "B";
} else if (percentage >= 60) {
    grade = "C";
} else {
    grade = "Fail";
}
 
console.log("Total Marks: " + total);
console.log("Percentage: " + percentage.toFixed(2) + "%");
console.log("Grade: " + grade);
 
//output:Example:
 
// Marks: 95, 88, 92, 90, 85
 
// Output:
 
// Total Marks: 450
// Percentage: 90.00%
// Grade: A+
 
//Task 13: Employee Shift Finder
 
let time = Number(prompt("Enter time (0-23):"));
 
if (time >= 6 && time < 14) {
    console.log("Morning Shift");
} else if (time >= 14 && time < 22) {
    console.log("Afternoon Shift");
} else if ((time >= 22 && time <= 23) || (time >= 0 && time < 6)) {
    console.log("Night Shift");
} else {
    console.log("Invalid Time");
}
 
//output:Example:
 
// Input: 8 → Morning Shift
// Input: 16 → Afternoon Shift
// Input: 23 → Night Shift
// Input: 3 → Night Shift
 
//Task 14: Loan Eligibility
 
let age2 = Number(prompt("Enter your age:"));
let salary2 = Number(prompt("Enter your monthly salary:"));
let experience2 = Number(prompt("Enter your experience (in years):"));
 
if (age2 >= 21 && salary2 >= 25000 && experience2 >= 2) {
    console.log("Eligible for Loan");
} else {
    console.log("Not Eligible for Loan");
}
 
//output:Example 1:
 
// Age = 25
// Salary = 30000
// Experience = 3
 
// Output:
 
// Eligible for Loan
 
// Example 2:
 
// Age = 20
// Salary = 30000
// Experience = 3
 
// Output:
 
// Not Eligible for Loan
 
//Task 15: Cab Fare Calculator
 
let distance = Number(prompt("Enter distance traveled (in KM):"));
let fare;
 
if (distance <= 5) {
    fare = distance * 20;
} else {
    fare = (5 * 20) + ((distance - 5) * 15);
}
 
console.log("Total Fare: ₹" + fare);
 
//output: Example 1:
 
// Distance = 4 KM
 
// Output:
 
// Total Fare: ₹80
 
// Example 2:
 
// Distance = 10 KM
 
// Calculation:
 
// First 5 KM = 5 × ₹20 = ₹100
 
//task16:Multiplication Table Generator Input a number
 
let number = Number(prompt("Enter a number:"));
 
for (let i = 1; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}
 
//output:5 x 1 = 5
// 5 x 2 = 10
// 5 x 3 = 15
// 5 x 4 = 20
// 5 x 5 = 25
// 5 x 6 = 30
// 5 x 7 = 35
// 5 x 8 = 40
// 5 x 9 = 45
// 5 x 10 = 50
 
//Task 17: Password Checker
 
let passwordLength = Number(prompt("Enter password length:"));
 
if (passwordLength < 6) {
    console.log("Weak");
} else if (passwordLength >= 6 && passwordLength <= 10) {
    console.log("Medium");
} else {
    console.log("Strong");
}
 
//output:
// Example Output:
 
// Input: 4 → Weak
// Input: 8 → Medium
// Input: 12 → Strong
 
//Task 18: Company Bonus System
 
let salary3 = Number(prompt("Enter Salary:"));
let experience3 = Number(prompt("Enter Experience (Years):"));
 
let bonusPercent;
let bonusAmount;
 
if (experience3 >= 0 && experience3 <= 2) {
    bonusPercent = 5;
} else if (experience3 >= 3 && experience3 <= 5) {
    bonusPercent = 10;
} else {
    bonusPercent = 20;
}
 
bonusAmount = (salary3 * bonusPercent) / 100;
 
console.log("Bonus Percentage: " + bonusPercent + "%");
console.log("Bonus Amount: ₹" + bonusAmount);
 
//output:Example:
// Salary = 50000
// Experience = 4
 
// Output:
 
// Bonus Percentage: 10%
// Bonus Amount: ₹5000
 
//Task 19: Countdown Timer
 
let count = 10;
 
while (count >= 1) {
    console.log(count);
    count--;
}
 
console.log("Happy New Year");
 
//output:
// 10
// 9
// 8
// 7
// 6
// 5
// 4
// 3
// 2
// 1
// Happy New Year
 
//Task 20: Interview Selection System
let degreeCompleted = true; // true or false
let communication = "Good"; // Good or Poor
let technicalScore = 75;
 
if (degreeCompleted) {
    if (communication === "Good") {
        if (technicalScore >= 70) {
            console.log("Selected for Interview");
        } else {
            console.log("Rejected: Technical Score is below 70");
        }
    } else {
        console.log("Rejected: Communication Skills are not Good");
    }
} else {
    console.log("Rejected: Degree is not Completed");
}
 
//output:Example Outputs:
 
// Degree = false
// Rejected: Degree is not Completed
// Degree = true, Communication = "Poor"
// Rejected: Communication Skills are not Good
// Degree = true, Communication = "Good", Technical Score = 60
// Rejected: Technical Score is below 70
// Degree = true, Communication = "Good", Technical Score = 75
 