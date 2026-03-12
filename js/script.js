const form = document.querySelector("#product-form");

let products = JSON.parse(localStorage.getItem("products")) || [];
const search = document.querySelector('input[type="search"]');

if (form) {

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const productName = document.querySelector("#product-name");
        const productImage = document.querySelector("#product-image");
        const productDescription = document.querySelector("#product-description");
        const productPrice = document.querySelector("#product-price");

        const product = {
            id: Date.now(),
            name: productName.value,
            image: productImage.value,
            description: productDescription.value,
            price: productPrice.value
        };

        products.push(product);

        localStorage.setItem("products", JSON.stringify(products));

        form.reset();
    });
}

const productContainer = document.querySelector(".row");

function addToList(productList = products) {

    productContainer.innerHTML = "";

    productList.forEach((product) => {

        productContainer.innerHTML += `
    
    <div class="col-md-4 mb-4">
      <div class="card h-100">
        <img src="${product.image}" class="card-img-top">
        <div class="card-body">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text">${product.description}</p>
          <p class="fw-bold">₹ ${product.price}</p>
          <button onclick="deleteProduct(${product.id})" class="btn btn-danger">Delete</button>
          <button onclick="editProduct(${product.id})" class="btn btn-warning">Edit</button>
        </div>
      </div>
    </div>
    `;
    });
}


if (productContainer) {
    addToList();
}


function deleteProduct(id) {

    products = products.filter((product) => product.id !== id);

    localStorage.setItem("products", JSON.stringify(products));

    addToList();
}

function editProduct(id) {

    const product = products.find((p) => p.id === id);

    localStorage.setItem("editProduct", JSON.stringify(product));

    window.location.href = "addproduct.html";

}

let editData = JSON.parse(localStorage.getItem("editProduct"));

if (editData && form) {

    document.querySelector("#product-name").value = editData.name;
    document.querySelector("#product-image").value = editData.image;
    document.querySelector("#product-description").value = editData.description;
    document.querySelector("#product-price").value = editData.price;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        products = products.map((product) => {

            if (product.id === editData.id) {

                return {
                    id: product.id,
                    name,
                    image,
                    description,
                    price
                };

            }

            return product;

        });

        localStorage.setItem("products", JSON.stringify(products));

        localStorage.removeItem("editProduct");

    });

}

const carousel = document.querySelector("#carouselExample");

if (search) {

    search.addEventListener("input", function () {

        const value = search.value.toLowerCase();

        if (value.length > 0) {
            carousel.style.display = "none";
        } else {
            carousel.style.display = "block";
        }

        const filteredProducts = products.filter((product) => {
            return product.name.toLowerCase().includes(value);
        });

        addToList(filteredProducts);

    });

}