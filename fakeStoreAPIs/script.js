const PRODUCTS_URL = "https://fakestoreapi.com/products";

async function getProducts(url) {
    try {
        let response = await fetch(url);
        let data = await response.json();

        localStorage.getItem("products", JSON.stringify(data));

        displayProducts(data);
        console.log(data);
    } catch(error) {
        console.log(error);
        
    }
}

const mainContainer = document.querySelector(".mainContainer");

getProducts(PRODUCTS_URL);

function displayProducts(products){
    products.forEach((product) => {
        const {description, price, image} = product;  
        
        mainContainer.innerHTML += `
            <div class="product">
                <img src="${image}" alt="">
                <p>${description}</p>
                <h4>&#8358; ${price}</h4>
            </div>
        `
    });
}
