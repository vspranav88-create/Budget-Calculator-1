function register1(){
    const user1={
        username:personname.value,
        email:email.value,
        phone:phone.value,
        password:password.value,
        transactions: []
    }
    console.log(user1);
    if(user1.username=="" || user1.email=="" || user1.password=="" || user1.phone==""){
        alert('Please fill the form')
    }
    else{
        localStorage.setItem(user1.email,JSON.stringify(user1))
        //store username name into localstorage
        localStorage.setItem('username',personname.value)
        alert('registration successfull')
        window.location.href="login.html"
    }
    
}

function login(){
    const user2={
        email:email.value,
        password:password.value
    }
    if(user2.email=="" || user2.password==""){
        alert('please fill the form')
        return;
    }

     let person = JSON.parse(localStorage.getItem(user2.email))

     if(person){
        if(user2.password === person.password){
               
             // Remember which user is logged in
            localStorage.setItem("currentUserEmail", user2.email);

            alert('login successfull')
           window.location.href="./dashboard.html"
        }
        else{
            alert('incorrect password')
        }
     }
    else{
      alert('account not found')
    }
}


function addIncome(){
  const userIncome = {
    id: Date.now(),
    type: "income",
    amount: Number(incomeAmount.value),
     description:incomeDescription.value,
    category: incomeCategory.value,
    date: new Date().toLocaleString()
  };
  console.log(userIncome);
  
 // Check empty fields
  if (userIncome.amount === "" || userIncome.category === "" || userIncome.description=="") {
    alert("Please fill the form.");
    return;
  }


   // Get logged-in user's email
  let currentUserEmail = localStorage.getItem("currentUserEmail");


  // Get logged-in user's data
let person = JSON.parse(localStorage.getItem(currentUserEmail));



// Check if user data exists
if (person === null) {
  alert("Please login again.");
  window.location.href = "login.html";
  return;
}

// Add income to this user's transactions
person.transactions.push(userIncome);

// Save updated user data in LocalStorage
localStorage.setItem(currentUserEmail, JSON.stringify(person));

alert("Income added successfully!");

// Go to dashboard
window.location.href = "dashboard.html";


}

function addExpense(){

    const userExpense={
        id:Date.now(),
        type:"expense",
        amount:Number(expenseAmount.value),
        description:expenseDescription.value,
        category:expenseCategory.value,
        date:new Date().toLocaleString()
    }
    console.log(userExpense);

     // Check empty fields
     if(userExpense.amount=="" || userExpense.category==""){
        alert('please fill the form')
        return;
     }

      // Get logged-in user's email
     let currentUserEmail=localStorage.getItem('currentUserEmail')
     console.log(currentUserEmail);
     
    
      // Get logged-in user's data
      let person=JSON.parse(localStorage.getItem(currentUserEmail))
      console.log(person);

      // Check if user data exists
if (person === null) {
  alert("Please login again.");
  window.location.href = "login.html";
  return;
}


// Add expense to this user's transactions
person.transactions.push(userExpense);

// Save updated user data in LocalStorage
localStorage.setItem(currentUserEmail, JSON.stringify(person));

alert("expense added successfully!");

// Go to dashboard
window.location.href = "dashboard.html";


}







function logout(){
    localStorage.clear()
    window.location.href="index.html"
}





         


