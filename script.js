const products = [
{ id:1, name:"Nike Air Max", price:120 },
{ id:2, name:"Adidas Runner", price:95 },
{ id:3, name:"Puma Sport", price:85 },
{ id:4, name:"Reebok Classic", price:90 },
{ id:5, name:"Jordan Elite", price:150 },
{ id:6, name:"Skechers Go", price:80 },
{ id:7, name:"Nike Zoom", price:130 },
{ id:8, name:"Adidas Boost", price:140 },
{ id:9, name:"Puma Future", price:100 },
{ id:10, name:"New Balance", price:110 },
{ id:11, name:"Asics Gel", price:105 },
{ id:12, name:"Fila Trend", price:75 },
{ id:13, name:"Converse Star", price:70 },
{ id:14, name:"Vans Street", price:65 },
{ id:15, name:"Woodland Trek", price:115 },
{ id:16, name:"Bata Comfort", price:60 },
{ id:17, name:"Campus Run", price:55 },
{ id:18, name:"Power Active", price:68 },
{ id:19, name:"Nike Revolution", price:125 },
{ id:20, name:"Puma Rider", price:99 },
{ id:21, name:"Adidas Neo", price:89 },
{ id:22, name:"Jordan Fly", price:145 },
{ id:23, name:"Skechers Max", price:92 },
{ id:24, name:"Reebok Flex", price:84 },
{ id:25, name:"Nike Premium", price:160 }
];

const productContainer = document.getElementById("products");

products.forEach(product => {
    productContainer.innerHTML += `
    <div class="card">
        <img src="https://picsum.photos/300/220?random=${product.id}">
        <div class="card-content">
            <h3>${product.name}</h3>
            <p class="price">$${product.price}</p>
            <button onclick="addToCart('${product.name}',${product.price})">
            Add To Cart
            </button>
        </div>
    </div>`;
});

let count = 0;
let total = 0;

function addToCart(name, price){

    count++;
    total += price;

    document.getElementById("cart-count").innerText = count;
    document.getElementById("total").innerText = total;

    const li = document.createElement("li");
    li.textContent = `${name} - $${price}`;

    document.getElementById("cart-items").appendChild(li);
}