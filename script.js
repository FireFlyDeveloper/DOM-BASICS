const products = [
    {
        name: "Burger",
        price: 20
    },
    {
        name: "Puto",
        price: 10
    },
    {
        name: "Hotdog Sandwich",
        price: 35
    },
    {
        name: "Coffee",
        price: 5
    },
    {
        name: "Oreo",
        price: 25
    },
    {
        name: "Milk",
        price: 50
    }
];

const containerProduct = document.getElementById('Products');
const containerCarts = document.getElementById('Carts');

function removeCart(nameData, priceData) {
    const div = document.createElement('div');

    const name = document.createElement('p');
    const price = document.createElement('p');

    name.innerHTML = nameData;
    price.innerHTML = priceData;

    name.id = "name";
    price.id = "price";

    div.append(name);
    div.append(price);

    div.addEventListener('click', () => {
        addCart(nameData, priceData);
        div.remove();
    });

    containerCarts.append(div);
}

function addCart(nameData, priceData) {
    const div = document.createElement('div');

    const name = document.createElement('p');
    const price = document.createElement('p');

    name.innerHTML = nameData;
    price.innerHTML = `₱${priceData}`;

    name.id = "name";
    price.id = `₱${priceData}`;

    div.append(name);
    div.append(price);

    div.addEventListener('click', () => {
        removeCart(nameData, priceData);
        div.remove();
    });

    containerProduct.append(div);
}

for (let i = 0; i < products.length; i++) {
    addCart(products[i].name, products[i].price);
}