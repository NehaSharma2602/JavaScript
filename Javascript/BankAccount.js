let choice = prompt("Press 1 for Registration or Press 2 for Login");

let balance = 1000;
function checking(){
    if(choice == 1){
    prompt("Name")
    Number(prompt("Password"))
    Number(prompt("Balance"))
    alert("Registered Successfully")
}
else if(choice == 2){
    login("Neha","neha2003")
}
}
if(choice == 1){
    prompt("Name")
    Number(prompt("Password"))
    Number(prompt("Balance"))
    alert("Registered Successfully")
}
else if(choice == 2){
    login()
}

function login(name,password){
    prompt("Name");
    prompt("Password");
    alert("Login successfully...")
    
}



alert("What you want to do: Deposit, Withdraw,ChangePassword, CheckAccountBalance,AccountNumber")
let num = Number(prompt("1.Deposit\n2.Withdraw\n3.ChangePassword\n4.CheckAccountBalance\n5.AccountNumber\n6.Exit"))


function deposit(){
    let am = prompt("Amount to be depoist: ")
    alert("amount deposited")
    return am;
}

function Withdraw(){
    let wam = Number(prompt("Amount to be withdrawn: "))
    if(wam==balance || wam<balance ){
        alert("Amount Withdrawn")
    }
    else{
        alert("insufficient amount")
    }
    return wam;
}

function changePassword(){
    prompt("Enter the old Password");
    prompt("Enter the new password of atleast 8 character")
    alert("Password changed")
}
function CheckAccountBalance(){
    aler("Your balance is: ")
}

function checkAccountNumber(){
    alert("Your account number is: 21462494895485")
}





switch(num){
    case 1: deposit();
            break;
    case 2: Withdraw();
            break;
    case 3: changePassword();
            break;
    case 4: CheckAccountBalance();
            break;
    case 5: checkAccountNumber();
            break;
    case 6: alert("Exit");
            break;
    default: alert("Invalid operation")
}