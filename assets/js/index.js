// ! variables

let productNameInput = document.querySelector("#productNameInput");
let productCategoryInput = document.querySelector("#productCategoryInput");
let productPriceInput = document.querySelector("#productPriceInput");
let productDescriptionInput = document.querySelector(
  "#productDescriptionInput"
);
let productImageInput = document.querySelector("#productImageInput");
let updateBtn = document.querySelector("#updateBtn");
let addBtn = document.querySelector("#addBtn");

// ################################################################

let allProduct = [];

if (localStorage.getItem("allProduct")) {
  allProduct = JSON.parse(localStorage.getItem("allProduct"));
  displayAllProduct();
}

var productImage;

function checkImageValue() {
  if (productImageInput.files[0] === undefined) {
    productImage = `./assets/imgs/image.jpg `;
  } else {
    productImage = `./assets/imgs/${productImageInput.files[0].name}`;
  }
}

function getInputValue() {
  checkImageValue();

  let product = {
    name: productNameInput.value,
    category: productCategoryInput.value,
    price: productPriceInput.value,
    description: productDescriptionInput.value,
    image: productImage,
  };

  allProduct.push(product);
  localStorage.setItem("allProduct", JSON.stringify(allProduct));

  console.log(allProduct);
  clear();
  displayAllProduct();
}

function clear() {
  productNameInput.value = "";
  productCategoryInput.value = "";
  productPriceInput.value = "";
  productDescriptionInput.value = "";
  productImageInput.value = "";
}

function displayAllProduct() {
  let html = "";

  //  b3ml el loop de 34an am4y 3la 3dd elmontagat
  for (let i = 0; i < allProduct.length; i++) {
    html += `        <div class="col-sm-6 col-md-4 col-lg-3">
          <div class="inner">
            <img src="${allProduct[i].image}" class="w-100" alt="">
            <div class="d-flex justify-content-between">
              <h2 class="h5">${allProduct[i].name}</h2>
              <span>price: ${allProduct[i].price} L.E</span>
            </div>
            <div>
              <h6>category: ${allProduct[i].category}</h6>
            </div>
            <p class="text-secondary">${allProduct[i].description}.</p>
            <button class="btn btn-outline-success" onclick="getProductInfo(${i})">update</button>
            <button class="btn btn-outline-danger" onclick="deleteElement(${i})" id="deleteBtn" >detete</button>
          </div>
        </div>`;
  }

  document.querySelector("#productRow").innerHTML = html;
}

function deleteElement(idx) {
  // delete element from array
  allProduct.splice(idx, 1);
  displayAllProduct();
  localStorage.setItem("allProduct", JSON.stringify(allProduct));
}

function searchElement(term) {
  // var term = document.querySelector("#searchInput").value;
  var cartona = "";

  for (let i = 0; i < allProduct.length; i++) {
    if (allProduct[i].name.toLowerCase().includes(term.toLowerCase())) {
      // console.log(allProduct[i]);

      cartona += `<div class="col-sm-6 col-md-4 col-lg-3">
          <div class="inner">
            <img src="${allProduct[i].image}" class="w-100" alt="">
            <div class="d-flex justify-content-between">
              <h2 class="h5">${allProduct[i].name}</h2>
              <span>price: ${allProduct[i].price} L.E</span>
            </div>
            <div>
              <h6>category: ${allProduct[i].category}</h6>
            </div>
            <p class="text-secondary">${allProduct[i].description}.</p>
            <button class="btn btn-outline-success" onclick="getProductInfo(${i})">update</button>
            <button class="btn btn-outline-danger" onclick="deleteElement(${i})" id="deleteBtn" >detete</button>
          </div>
        </div>`;
    }
  }

  document.querySelector("#productRow").innerHTML = cartona;
}
searchElement();

var updatedIndex;

function getProductInfo(i) {
  updatedIndex = i;
  productNameInput.value = allProduct[i].name;
  productCategoryInput.value = allProduct[i].category;
  productPriceInput.value = allProduct[i].price;
  productDescriptionInput.value = allProduct[i].description;

  // * hide add btn
  addBtn.classList.add("d-none");
  // * show update btn
  updateBtn.classList.remove("d-none");
}

function updateproduct() {
  allProduct[updatedIndex].name = productNameInput.value;
  allProduct[updatedIndex].category = productCategoryInput.value;
  allProduct[updatedIndex].price = productPriceInput.value;
  allProduct[updatedIndex].description = productDescriptionInput.value;

  if (productImageInput.files.length > 0) {
    allProduct[updatedIndex].imagePath =
      "./assets/imgs/" + productImageInput.files[0].name;
  }

  localStorage.setItem("allProduct", JSON.stringify(allProduct));
  displayAllProduct();
  clear();

  updateBtn.classList.add("d-none");
  addBtn.classList.remove("d-none");
}
