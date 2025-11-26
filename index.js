let description;
let amount;
let totalExpense;
let expense = [];
function additem (){
   description = document.getElementById("description").value;
   amount = Number(document.getElementById("amount").value);
   let descriptionErr = document.getElementById("descriptionErr");
   let amountErr = document.getElementById("amountErr");
   descriptionErr.style.display = "none"
   amountErr.style.display = "none";
   if (description == "" && amount == "") {
      descriptionErr.style.display = "block";
      amountErr.style.display = "block";
     descriptionErr.textContent = `please input a value`;
     amountErr.textContent = `please input a value`;
     return;
   } else if (description == "" && amount !== "") {
      descriptionErr.style.display = "block";
      amountErr.style.display = "none";
     descriptionErr.textContent = `please input a value`;
     return;
   } else if (description !== "" && amount == "") {
      descriptionErr.style.display = "none";
      amountErr.style.display = "block";
     amountErr.textContent = `please input a value`;
     return;
   }
   else {
      expense.push({amount });
      descriptionErr.style.display = "none";
      amountErr.style.display = "none";
      tableRow = document.getElementById("tablebody");
      tableRow.innerHTML += `<tr>
      <td>${description}</td>
      <td>${amount}</td>
      <td><button class = "delbtn" onclick="deleteTask(this)">delete</button></td>
      </tr>`;
      document.getElementById("description").value = "";
      document.getElementById("amount").value = "";
      calc();
   } 
}
function calc(){
   let total = 0;
   for (let i = 0; i < expense.length; i++) {
     total += expense[i].amount;
   }
   totalExpense = document.getElementById("totalExpense");
   totalExpense.textContent = `Total Expense: ${total}`;
} 
function deleteTask(del,index) {
  // find the list
  expense.splice(index,1)
  let Item = del.parentElement.parentElement
  Item.remove();
  calc()
}