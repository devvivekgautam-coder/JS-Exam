let products = JSON.parse(localStorage.getItem("products")) || [];

document.getElementById("btn").addEventListener("click", function (e) {
    e.preventDefault();

    let form = document.getElementById("form");

    let name = document.getElementById("productName").value;
    let price = document.getElementById("price").value;
    let url = document.getElementById("url").value;

    let product = { name, price, url };

    products.push(product);

    localStorage.setItem("products", JSON.stringify(products));

    form.reset();

    Swal.fire({
        title: "Product Added Successfully!",
        icon: "success",
        draggable: false
    });
});

function displayProducts() {
    let list = document.getElementById("productList");
    list.innerHTML = "";

    let products = JSON.parse(localStorage.getItem("products")) || [];

    products.forEach((p, index) => {
        let div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <img src="${p.url}" alt="">
                <div>
                    <h4>${p.name}</h4>
                    <p>₹${p.price}</p>
                </div>
                <button onclick="deleteProduct(${index})">Delete</button>
                <button onclick="editProduct(${index})">Edit</button>
            `;

        list.appendChild(div);
    });
}

function deleteProduct(index) {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    
    products.splice(index, 1);
    
    localStorage.setItem("products", JSON.stringify(products));
    
    displayProducts();
}

function editProduct(index) {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    products.splice(index, 1);


    document.getElementById("productName").value = name;
    document.getElementById("price").value = price;
    document.getElementById("url").value = url;

}