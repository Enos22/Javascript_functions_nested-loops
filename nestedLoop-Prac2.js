// function customerReservation(){
//     console.log('Welcome to GRVL Resort customer Reservation page');
//     console.log("------------------The Touch of hospitality-----------------");

//     const customerDetails = {};
//     customerDetails.firstname = prompt('Enter your First name:');
//     customerDetails.secondName = prompt('Enter your Second name: ');
//     customerDetails.idNumber = prompt('Enter your passport or Id number: ');
//     customerDetails.roomSize = prompt('Which room size to you need?');
//     customerDetails.checkInDay = prompt('When are you likely to check in?');
//     customerDetails.otherDetails = prompt('Are there any other special considerations you may have in reagrd to your reservation?');
    
//     function displayCustomerData(){
//         console.log(`${firstname}, ${secondName},${idNumber}, ${roomSize}, ${checkInDay},${otherDetails}`);
//     }
//     displayCustomerData();
// }
// customerReservation();

//OR MAY ALSO BE;

function customerReservation() {
    console.log('Welcome to GRVL Resort customer Reservation page');
    console.log("------------------ The Touch of Hospitality -----------------");

    const customerDetails = {};

    // Collect customer information
    customerDetails.firstName = prompt('Enter your First Name:');
    customerDetails.secondName = prompt('Enter your Second Name:');
    customerDetails.idNumber = prompt('Enter your Passport or ID Number:');
    customerDetails.roomSize = prompt('Which room size do you need? (e.g., Single, Double, Suite)');
    customerDetails.checkInDay = prompt('When are you likely to check in? (e.g., 2026-07-15)');
    customerDetails.otherDetails = prompt('Any special considerations or requests for your reservation?');

    // Inner function to display the data
    function displayCustomerData() {
        console.log('\n--- Reservation Summary ---');
        console.log(`Name: ${customerDetails.firstName} ${customerDetails.secondName}`);
        console.log(`ID/Passport: ${customerDetails.idNumber}`);
        console.log(`Room Size: ${customerDetails.roomSize}`);
        console.log(`Check-in Date: ${customerDetails.checkInDay}`);
        console.log(`Special Requests: ${customerDetails.otherDetails || 'None'}`);
    }

    displayCustomerData();
}

// Run the reservation function
customerReservation();