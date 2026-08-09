let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let create = document.getElementById("submit");

// calculate the tolal
function getTotal() {
  if (price.value !== "") {
    let result =
      Number(price.value) +
      Number(taxes.value) +
      Number(ads.value) -
      Number(discount.value);
    total.innerHTML = result;
    total.style.backgroundColor = "#040";
  } else {
    total.innerHTML = "";
    total.style.backgroundColor = " rgb(117, 30, 30)";
  }
}
let mood = "create";
let tmp;
let dataPro;
// create product and save localstorage

if (localStorage.product == null) {
  dataPro = [];
} else {
  dataPro = JSON.parse(localStorage.product);
}

create.onclick = function () {
  let product = {
    title: title.value,
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value,
  };
  if(title.value != "" && price.value != "" && category.value != "" && count.value <=100){
  if (mood === "create") {
    for (let j = 0; j < product.count; j++) {
      dataPro.push(product);
    }
  } else {
    dataPro[tmp] = product;
    mood = "create";
    count.style.display = "block";
    create.innerHTML = "Create";
  }
  clearInput();
  }

  localStorage.setItem("product", JSON.stringify(dataPro));
  showData();
  if (dataPro.length > 0) {
    deleteAll.style.display = "block";
  }
  deleteAll.innerHTML = `Delete All (${dataPro.length})`;
  showData();
};
//clear inputs
function clearInput() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "";
  count.value = "";
  category.value = "";
}

//read
function showData() {
  getTotal();
  let table = " ";
  for (let i = 0; i < dataPro.length; i++) {
    table += `
        <tr>
        <td>${i+1}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].taxes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].category}</td>
       
        <td><button onclick="updateData(${i})" id="update">update</button></td>
        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
        </tr>
    `;
    document.getElementById("table").innerHTML = table;
  }
}
showData();

// delete Data
function deleteData(i) {
  dataPro.splice(i, 1);
  localStorage.product = JSON.stringify(dataPro);
  showData();
  i == 0 ? window.location.reload() : "";
}

// deleteAll
let deleteAll = document.getElementById("deleteAll");
if (dataPro.length > 0) {
  deleteAll.style.display = "block";
}

deleteAll.onclick = function () {
  dataPro = [];
  localStorage.clear();
  window.location.reload();
};

function updateData(i) {
  title.value = dataPro[i].title;
  price.value = dataPro[i].price;
  taxes.value = dataPro[i].taxes;
  ads.value = dataPro[i].ads;
  discount.value = dataPro[i].discount;
  total.value = dataPro[i].total;
  category.value = dataPro[i].category;
  getTotal();
  count.style.display = "none";
  create.innerHTML = "Update";
  mood = "update";
  tmp = i;
  scroll({
    top: 0,
    behavior: "smooth",
  });
  localStorage.product = JSON.stringify(dataPro);
  showData();
}
// search
let searchMood = "title";

function getSearchMode(id) {
  let search = document.getElementById("search");
  if (id == "titleSearch") {
    searchMood = "title";
    search.placeholder = "Search By Title";
  } else {
    searchMood = "category";
    search.placeholder = "Search By Category";
  }

  search.focus();
  search.value = "";
  showData();
}
function searchData(value) {
  let table = "";
  for (let i = 0; i < dataPro.length; i++) {
    if (searchMood == "title") {
      if (dataPro[i].title.toLowerCase().includes(value.toLowerCase())) {
        table += `
        <tr>
        <td>${i}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].taxes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].category}</td>
       
        <td><button onclick="updateData(${i})" id="update">update</button></td>
        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
        </tr>
    `;
      }
    } else {
      if (dataPro[i].category.toLowerCase().includes(value.toLowerCase())) {
        table += `
        <tr>
        <td>${i}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].taxes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].category}</td>
       
        <td><button onclick="updateData(${i})" id="update">update</button></td>
        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
        </tr>
    `;
      }
    }

    document.getElementById("table").innerHTML = table;
  }
}
