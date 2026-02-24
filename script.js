const inputElement = document.getElementById('myInput');
const quantityElement = document.getElementById('quantity');
const dateElement = document.getElementById('myDate');
const list = document.getElementById('list');

let today = new Date().toISOString().split("T")[0];
dateElement.setAttribute("min", today);


function addInput() {

  if (inputElement.value.trim() === "" || dateElement.value === "") {
     alert("Please Enter Items");
    return;
  }

  const data = {
    name: inputElement.value,
    quantity: quantityElement.value,
    date: dateElement.value
  };

  let items = JSON.parse(localStorage.getItem("items")) || [];

  items.unshift(data); // Last added item sabse upar
  localStorage.setItem("items", JSON.stringify(items));

  displayItems();
  inputElement.value = "";
  quantityElement.value = "";
  dateElement.value = today;// reset to current date again

}


function displayItems() {
  list.innerHTML = "";
  let items = JSON.parse(localStorage.getItem("items")) || [];

  items.forEach((item, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${item.name} - ${item.date} - ${item.quantity}
      <button onclick="editItem(${index})">Edit</button>
      <button onclick="deleteItem(${index})">Delete</button>
    `;

    list.appendChild(li);
  });
}
displayItems();


function deleteItem(index) {
  let items = JSON.parse(localStorage.getItem("items")) || [];

  items.splice(index, 1); // remove item
  localStorage.setItem("items", JSON.stringify(items));

  displayItems(); // refresh list
}


function editItem(index) {


  let items = JSON.parse(localStorage.getItem("items")) || [];

  let newName = prompt("Edit item name:", items[index].name);
  let newQuantity = prompt("Edit item quantity:", items[index].quantity);
  let newDate = prompt("Edit item date:", items[index].date);

  if (newName !== null && newDate !== null && newQuantity !== null) {
    items[index].name = newName;
    items[index].quantity = newQuantity;
    items[index].date = newDate;

    localStorage.setItem("items", JSON.stringify(items));
    displayItems(); // refresh list
  }
}



