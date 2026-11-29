// 1. Setup starting balance and PIN
alert("WELCOME TO BRM BANK ATM! 🏧");

let userPin = prompt("Create a 4-digit PIN for your card:");
let balance = 1000; // Starting money in the account

alert("✅ PIN created! Your starting balance is $" + balance);

// 2. Ask the user to log in with their PIN
let enteredPin = prompt("Please enter your PIN to access your account:");

if (enteredPin === userPin) {
  // 3. Show menu options using switch
  let choice = prompt(
    "Login successful! What would you like to do?\n" +
    "1 - Check Balance\n" +
    "2 - Deposit Money\n" +
    "3 - Withdraw Money"
  );

  switch (choice) {
    case "1":
      alert("💰 Your current balance is: $" + balance);
      break;

    case "2":
      let deposit = Number(prompt("How much money do you want to deposit?"));
      balance = balance + deposit;
      alert("✅ Deposited! Your new balance is: $" + balance);
      break;

    case "3":
      let withdraw = Number(prompt("How much money do you want to withdraw?"));
      
      // Check if they have enough money
      if (withdraw > balance) {
        alert("❌ Not enough money! Your balance is only $" + balance);
      } else {
        balance = balance - withdraw;
        alert("💵 Please take your cash. Your new balance is: $" + balance);
      }
      break;

    default:
      alert("⚠️ Invalid option. Please pick 1, 2, or 3 next time.");
      break;
  }

} else {
  alert("❌ Wrong PIN! Card blocked for security.");
}
