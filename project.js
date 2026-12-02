const products = [
    {name: "Black Jordan Basketball Shoes", category: "Jordan", price: 200, image: "images/jordan.jpg"},
    {name: "White Adidas Running Shoes", category: "Adidas", price: 150, image: "images/adidas-running.jpg"},
    {name: "Red Nike Soccer Cleats", category: "Nike", price: 120, image: "images/nike-red-cleats.jpg"},
    {name: "Blue Puma Sneakers", category: "Puma", price: 85, image: "images/puma-blue-sneakers.jpg"},
    {name: "Black Timberland Boots", category: "Timberland", price: 160, image: "images/timberland-black.jpg"},
    {name: "White Reebok Sneakers", category: "Reebok", price: 75, image: "images/reebok-sneakers-white.jpg"},
    {name: "Gray Salomon Hiking Shoes", category: "Salomon", price: 190, image: "images/grey-hiking.avif"},
    {name: "Green New Balance Sneakers", category: "New Balance", price: 100, image: "images/nb-green1.jpeg"},
    {name: "Pink Under Armour Basketball Shoes", category: "Under Armour", price: 90, image: "images/curry-1.jpeg"},
    {name: "Brown Nike Football Cleats", category: "Nike", price: 195, image: "images/brown-cleats-nike.jpeg"},
    {name: "Black Dress Shoes", category: "Clarks", price: 110,image: "images/dress-shoes.jpeg"},
    {name: "White Adidas Sneakers", category: "Adidas", price: 120,image: "images/sambas.webp"},
    {name: "Black Reebok Sneakers", category: "Reebok", price: 70, image: "images/reebok14.avif" },
    {name: "Black Adidas Running Shoes", category: "Adidas", price: 140, image: "images/adidas-1.webp"},
    {name: "White Salomon Hiking Shoes", category: "Salomon", price: 180, image: "images/salomon19.webp" },
    {name: "Purple Jordan Basketball Shoes", category: "Jordan", price: 180, image: "images/jordan-purple.webp" },
    {name: "Brown Dress Shoes", category: "Clarks", price: 115, image: "images/brown-clarks.jpeg" },
    {name: "Tan Timberland Boots", category: "Timberland", price: 190, image: "images/timberland-tan.webp" },
    {name: "Pink Nike Football Cleats", category: "Nike", price: 120, image: "images/pink-cleats.webp" },
    {name: "Yellow Nike Sneakers", category: "Nike", price: 300, image: "images/yellow-nike.webp" },
];

let shoppingCart = [];
const container = document.querySelector(".container");
const cartContainer = document.querySelector(".cart-container");
const total = document.querySelector("#total");
function inject(item){
container.insertAdjacentHTML(
"beforeend",
`<div class="card">
<h2>${item.name}</h2>
<img src="${item.image}" alt="${item.name}">
<p>Brand: ${item.category}</p>
<product>Price: $${item.price}</product>
<button class ="add-btn">Add to Cart </button>
</div>`
);
}

function displayProducts(items){
container.innerHTML = "";
items.forEach(inject);
const buttons = document.querySelectorAll(".add-btn");
buttons.forEach(function(button, index){
button.addEventListener("click", function(){
addItem(items[index]);
});
});
}
function filterProducts(brand) {
    if (brand === "All") {
        displayProducts(products);
    } else {
        const filteredProducts = products.filter(function(product){
            return product.category === brand;
        });
        displayProducts(filteredProducts);
    }
}
function addItem(item){
shoppingCart.push(item);
displayCart();
}
function removeItem(index){
    shoppingCart.splice(index,1);
    displayCart();
}
function displayCart(){
    cartContainer.innerHTML = "";
    let cartTotal = 0;
    shoppingCart.forEach(function(item, index) {
        cartTotal = cartTotal + item.price;
        cartContainer.insertAdjacentHTML(
            "beforeend",
            `<div class ="cart-item">
            <p>${item.name} - $${item.price}</p>
            <button class ="remove-btn">Remove</button>
            </div>`
        );
    });
const removeButtons = document.querySelectorAll(".remove-btn");
removeButtons.forEach(function(button,index) {
    button.addEventListener("click", function(){
        removeItem(index);
    });
});
total.textContent = cartTotal;
}
const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach(function(button){
    button.addEventListener("click", function(){
        filterProducts(button.textContent);
    });
});
displayProducts(products);
displayCart();
