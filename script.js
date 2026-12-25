
let page = "dial";
let balance = 100;
let pin = "1234";
let receiver = "";
let amount = 0;
let transactions = [];

const heading = document.getElementById("heading");
const message = document.getElementById("message");
const input = document.getElementById("input");
const action = document.getElementById("action");

function show(title, text, placeholder, button) {
    heading.innerText = title;
    message.innerText = text;
    input.value = "";
    input.placeholder = placeholder;
    action.innerText = button;
}

function menu() {
    page = "menu";

    show("– ZAAD SERVICES –",
        "1. Show Balance\n\n" +
        "2. Send Money\n\n" +
        "3. Withdraw Cash\n\n" +
        "4. Pay Bill\n\n" +
        "5. Show Transaction\n\n" +
        "6. E-Voucher\n\n" +
        "7. Account Management\n\n" +
        "8. Darasalam Bank\n\n" +
        "9. TAAJ\n\n" +
        "00. EXIT",
        "Reply", "Send");
}

function start() {
    page = "dial";

    show("Dial USSD code",
        "Dial *888# to open ZAAD Services.",
        "*888#", "Call");
}

function success(text) {
    page = "success";

    show("ZAAD SERVICE",
        text,
        "Reply", "Send");
}

function send() {
    let value = input.value.trim();

    if (page === "dial") {
        page = "pin";

        show("Enter your PIN",
            "Enter your ZAAD PIN:",
            "Enter PIN", "Send");
    }

    else if (page === "pin") {
        if (value !== pin) {
            alert("Incorrect PIN! Demo PIN is 1234");
            return;
        }

        menu();
    }

    else if (page === "menu") {
        if (value === "1") {
            page = "balance";

            show("Show Balance",
                "Your available balance is:\n\n$" +
                balance.toFixed(2),
                "Reply", "Send");
        }

        else if (value === "2") {
            page = "receiver";

            show("Send Money",
                "Enter recipient mobile number:",
                "Mobile Number", "Next");
        }

        else if (value === "3") {
            page = "withdraw";

            show("Withdraw Cash",
                "Enter amount to withdraw:",
                "Amount", "Next");
        }

        else if (value === "4") {
            page = "bill";

            show("Pay Bill",
                "Enter bill reference number:",
                "Reference", "Next");
        }

        else if (value === "5") {
            page = "history";

            show("Transaction History",
                transactions.length
                ? transactions.join("\n\n")
                : "No transactions yet.",
                "Reply", "Send");
        }

        else if (value === "6") {
            page = "voucher";

            show("E-Voucher",
                "1. Buy Voucher\n\n2. Redeem Voucher",
                "Reply", "Send");
        }

        else if (value === "7") {
            page = "account";

            show("Account Management",
                "1. Account Information\n\n2. Change PIN",
                "Reply", "Send");
        }

        else if (value === "8") {
            page = "bank";

            show("Darasalam Bank",
                "1. Bank Transfer\n\n2. Bank Balance",
                "Reply", "Send");
        }

        else if (value === "9") {
            page = "taaj";

            show("TAAJ",
                "1. TAAJ Balance\n\n2. TAAJ Services",
                "Reply", "Send");
        }

        else if (value === "00") {
            success("Thank you for using ZAAD!\n\nSession Ended");
        }

        else {
            alert("Invalid option!");
        }
    }

    else if (page === "receiver") {
        if (value.length < 5) {
            alert("Enter a valid mobile number");
            return;
        }

        receiver = value;
        page = "amount";

        show("Send Money",
            "Recipient: " + receiver +
            "\n\nEnter amount to send:",
            "Amount USD", "Next");
    }

    else if (page === "amount") {
        amount = Number(value);

        if (amount <= 0 || isNaN(amount)) {
            alert("Enter valid amount");
            return;
        }

        if (amount > balance) {
            alert("Insufficient Balance!");
            return;
        }

        page = "confirm";

        show("Confirm Transfer",
            "To: " + receiver +
            "\nAmount: $" + amount.toFixed(2) +
            "\n\n1. Confirm\n\n2. Cancel",
            "Reply", "Send");
    }

    else if (page === "confirm") {
        if (value === "1") {
            balance -= amount;

            transactions.unshift(
                "Sent $" + amount.toFixed(2) +
                " to " + receiver +
                "\nSuccessful"
            );

            success(
                "Transaction Successful!\n\n" +
                "To: " + receiver +
                "\nAmount: $" + amount.toFixed(2) +
                "\nNew Balance: $" + balance.toFixed(2)
            );
        }

        else {
            menu();
        }
    }

    else if (page === "balance") {
        menu();
    }

    else if (page === "history") {
        menu();
    }

    else if (page === "success") {
        menu();
    }

    else if (page === "withdraw") {
        amount = Number(value);

        if (amount <= 0 || isNaN(amount)) {
            alert("Enter valid amount");
            return;
        }

        if (amount > balance) {
            alert("Insufficient Balance!");
            return;
        }

        page = "withdrawConfirm";

        show("Withdraw Cash",
            "Amount: $" + amount.toFixed(2) +
            "\n\n1. Confirm\n\n2. Cancel",
            "Reply", "Next");
    }

    else if (page === "withdrawConfirm") {
        if (value === "1") {
            balance -= amount;

            transactions.unshift(
                "Withdraw $" + amount.toFixed(2) +
                "\nSuccessful"
            );

            success("Withdrawal Successful!\n\nNew Balance: $" +
                balance.toFixed(2));
        }

        else {
            menu();
        }
    }

    else if (page === "bill") {
        receiver = value;
        page = "billAmount";

        show("Pay Bill",
            "Enter bill amount:",
            "Amount", "Next");
    }

    else if (page === "billAmount") {
        amount = Number(value);

        if (amount <= 0 || isNaN(amount) || amount > balance) {
            alert("Invalid amount or insufficient balance");
            return;
        }

        page = "billConfirm";

        show("Confirm Bill",
            "Reference: " + receiver +
            "\nAmount: $" + amount.toFixed(2) +
            "\n\n1. Confirm\n\n2. Cancel",
            "Reply", "Send");
    }

    else if (page === "billConfirm") {
        if (value === "1") {
            balance -= amount;

            transactions.unshift(
                "Bill Paid $" + amount.toFixed(2) +
                "\nSuccessful"
            );

            success("Bill Payment Successful!\n\nNew Balance: $" +
                balance.toFixed(2));
        }

        else {
            menu();
        }
    }

    else if (page === "voucher") {
        if (value === "1") {
            page = "voucherBuy";

            show("Buy Voucher",
                "Enter voucher amount:",
                "Amount", "Next");
        }

        else if (value === "2") {
            page = "voucherRedeem";

            show("Redeem Voucher",
                "Enter voucher code:",
                "Code", "Send");
        }

        else {
            alert("Invalid option");
        }
    }

    else if (page === "voucherBuy") {
        amount = Number(value);

        if (amount <= 0 || amount > balance || isNaN(amount)) {
            alert("Invalid amount or insufficient balance");
            return;
        }

        balance -= amount;

        transactions.unshift("Voucher Purchased $" + amount);

        success("Voucher Purchased!\n\nNew Balance: $" +
            balance.toFixed(2));
    }

    else if (page === "voucherRedeem") {
        success("Voucher Redeemed Successfully!");
    }

    else if (page === "account") {
        if (value === "1") {
            show("Account Information",
                "ZAAD Demo Account\n\nBalance: $" +
                balance.toFixed(2),
                "Reply", "Send");

            page = "accountInfo";
        }

        else if (value === "2") {
            page = "changePin";

            show("Change PIN",
                "Enter new PIN:",
                "New PIN", "Send");
        }

        else {
            alert("Invalid option");
        }
    }

    else if (page === "changePin") {
        if (value.length < 4) {
            alert("PIN must be 4 digits");
            return;
        }

        pin = value;

        success("PIN Changed Successfully!");
    }

    else if (page === "accountInfo") {
        menu();
    }

    else if (page === "bank") {
        if (value === "1") {
            page = "bankTransfer";

            show("Bank Transfer",
                "Enter account number:",
                "Account Number", "Next");
        }

        else if (value === "2") {
            page = "bankBalance";

            show("Bank Balance",
                "Darasalam Demo Balance:\n\n$" +
                balance.toFixed(2),
                "Reply", "Send");
        }

        else {
            alert("Invalid option");
        }
    }

    else if (page === "bankTransfer") {
        receiver = value;
        page = "bankAmount";

        show("Bank Transfer",
            "Account: " + receiver +
            "\n\nEnter amount:",
            "Amount", "Next");
    }

    else if (page === "bankAmount") {
        amount = Number(value);

        if (amount <= 0 || amount > balance || isNaN(amount)) {
            alert("Invalid amount or insufficient balance");
            return;
        }

        balance -= amount;

        transactions.unshift("Bank Transfer $" + amount);

        success("Bank Transfer Successful!\n\nNew Balance: $" +
            balance.toFixed(2));
    }

    else if (page === "bankBalance") {
        menu();
    }

    else if (page === "taaj") {
        if (value === "1") {
            page = "taajBalance";

            show("TAAJ Balance",
                "Demo Balance:\n\n$50.00",
                "Reply", "Send");
        }

        else if (value === "2") {
            success("Welcome to TAAJ Services!");
        }

        else {
            alert("Invalid option");
        }
    }

    else if (page === "taajBalance") {
        menu();
    }

    else {
        menu();
    }
}

function cancel() {
    menu();
}

input.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        send();
    }
});
