const products = [
    {
        name: "Product1",
        desc: "This is a sample description",
        price: 45,
        imgURL: "https://picsum.photos/id/9/300/300"
    },
    {
        name: "Product2",
        desc: "This is a sample description",
        price: 54,
        imgURL: "https://picsum.photos/id/6/300/300"
    },
    {
        name: "Product3",
        desc: "This is a sample description",
        price: 65,
        imgURL: "https://picsum.photos/id/5/300/300"
    }
];

let cart = []; // stores cart items

function showProducts() {
    let str = `<div class="row">`;

    products.forEach((e, index) => {
        str += `
        <div class="box">
            <img src="${e.imgURL}" />
            <h3>${e.name}</h3>
            <p>${e.desc}</p>
            <h4>₹${e.price}</h4>
            <button class="btn" onclick="addToCart(${index})">
                Add to Cart
            </button>
        </div>
        `;
    });

    str += `</div>`;
    document.getElementById("root").innerHTML = str;
}

function addToCart(index) {
    cart.push(products[index]);
    document.getElementById("cartCount").innerText = cart.length;
    alert(products[index].name + " added to cart!");
}
