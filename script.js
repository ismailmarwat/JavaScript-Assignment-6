// script.js - JavaScript Assignment #6 – Switch Statement Practice

// =============================================
// 1. Employee Role Access System
// =============================================
function checkEmployeeRole() {
    let role = prompt("Enter your role (admin / manager / developer / intern):");
    
    // Convert to lowercase to make input case-insensitive
    if (role) {
        role = role.toLowerCase().trim();
    }

    switch (role) {
        case "admin":
            alert("Full system access granted!\nYou can manage users, settings, and all data.");
            break;

        case "manager":
            alert("Team management access granted!\nYou can view team performance and assign tasks.");
            break;

        case "developer":
            alert("Code access granted!\nYou can view, edit and deploy code changes.");
            break;

        case "intern":
            alert("Limited access granted!\nYou can view documentation and assigned learning tasks.");
            break;

        default:
            alert("Invalid input. Please enter a valid role:\nadmin / manager / developer / intern");
    }
}

// =============================================
// 2. Online Payment Method Selection
// =============================================
function selectPaymentMethod() {
    let method = prompt("Choose payment method (credit / debit / upi / cod):");

    if (method) {
        method = method.toLowerCase().trim();
    }

    switch (method) {
        case "credit":
            alert("Credit Card selected\nYou'll be redirected to secure payment gateway.");
            break;

        case "debit":
            alert("Debit Card selected\nPlease enter your card details.");
            break;

        case "upi":
            alert("UPI selected\nPlease enter your UPI ID (example@upi)");
            break;

        case "cod":
            alert("Cash on Delivery selected\n₹50 extra convenience fee may apply.");
            break;

        default:
            alert("Invalid payment method!\nPlease choose: credit, debit, upi, or cod");
    }
}

// =============================================
// 3. Order Status Checker
// =============================================
function checkOrderStatus() {
    let status = prompt("Enter order status (placed / packed / shipped / delivered / cancelled):");

    if (status) {
        status = status.toLowerCase().trim();
    }

    switch (status) {
        case "placed":
            alert("Order Placed ✓\nYour order has been successfully received.");
            break;

        case "packed":
            alert("Order Packed ✓\nYour items are being prepared for shipping.");
            break;

        case "shipped":
            alert("Order Shipped ✈️\nYour order is on its way!");
            break;

        case "delivered":
            alert("Order Delivered 🎉\nEnjoy your purchase! Thank you for shopping with us.");
            break;

        case "cancelled":
            alert("Order Cancelled ❌\nYour order has been cancelled.");
            break;

        default:
            alert("Invalid status!\nValid statuses: placed, packed, shipped, delivered, cancelled");
    }
}

// =============================================
// 4. Office Working Day Checker
// =============================================
function checkWorkingDay() {
    let day = prompt("Enter day name (Monday – Sunday):");

    if (day) {
        day = day.toLowerCase().trim();
    }

    switch (day) {
        case "monday":
        case "tuesday":
        case "wednesday":
        case "thursday":
        case "friday":
            alert("Working Day 💼\nFull working day - 9:00 AM to 6:00 PM");
            break;

        case "saturday":
            alert("Half Day 🕐\nWorking from 9:00 AM to 2:00 PM");
            break;

        case "sunday":
            alert("Holiday 🌴\nEnjoy your weekend!");
            break;

        default:
            alert("Invalid day name!\nPlease enter: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday or Sunday");
    }
}

// =============================================
// Run one function at a time (uncomment the one you want to test)
// =============================================

// checkEmployeeRole();
// selectPaymentMethod();
// checkOrderStatus();
// checkWorkingDay();

// You can also call them one by one in sequence:
checkEmployeeRole();
selectPaymentMethod();
checkOrderStatus();
checkWorkingDay();