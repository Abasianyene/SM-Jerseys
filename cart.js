// Cart logic for all pages

let iconCart = document.querySelector('.cart-icon');
let closeCart = document.querySelector('.close');
let body = document.querySelector('body');
let listProductHTML = document.querySelector('.listProduct');
let listCartHTML = document.querySelector('.listCart');
let iconCartSpan = document.querySelector('.cart-icon span');

let listProducts = [];
let carts = [];

let allProducts = [];

function loadAllProducts() {
    const files = ['products1.json', 'products2.json', 'products3.json', 'products4.json', 'productsx.json'];
    let promises = files.map(file => fetch(file).then(r => r.json()));
    Promise.all(promises).then(results => {
        allProducts = results.flat();
        addCartToHTML(); // Update cart display after loading all products
    });
}
loadAllProducts();

iconCart?.addEventListener('click', () => {
    body.classList.toggle('showCart')
});
closeCart?.addEventListener('click', () => {
    body.classList.toggle('showCart')
});

const addDataToHTML = () => {
    listProductHTML.innerHTML = '';
    if(listProducts.length > 0){
        listProducts.forEach(product => {
            let newProduct = document.createElement('div');
            newProduct.classList.add('item');
            newProduct.dataset.id = product.id;
            newProduct.innerHTML = `
                <div class="col-4">
                    <a><img src="${product.image}" alt="${product.name || ''}"></a>
                    <h4>${product.name || ''}</h4>
                    <div class="rating">${product.rating || ''}</div>
                    <p>&#8358;${product.price || ''}</p>
                    <button class="btn addCart"><i class="fa fa-cart-plus"></i></button>
                </div>
            `;
            listProductHTML.appendChild(newProduct);
        });
    }
}

listProductHTML?.addEventListener('click', (event) => {
    const addCartBtn = event.target.closest('.addCart');
    if (addCartBtn) {
        console.log('Add to cart clicked!');
        let product_id = addCartBtn.closest('.item').dataset.id;
        addToCart(product_id);
    }
});

const addToCart = (product_id) => {
    console.log('Adding product to cart:', product_id);
    let positionThisProductInCart = carts.findIndex((value) => value.product_id == product_id)
    if(carts.length <=0){
        carts = [{
            product_id: product_id,
            quantity: 1
        }]
    }else if(positionThisProductInCart < 0){
        carts.push({
            product_id: product_id,
            quantity: 1
        });
    }else{
        carts[positionThisProductInCart].quantity = carts[positionThisProductInCart].quantity + 1;
    }
    addCartToHTML();
    addCartToMemory();
}
const addCartToMemory = () => {
    localStorage.setItem('cart', JSON.stringify(carts));
}
const addCartToHTML = () => {
    listCartHTML.innerHTML = '';
    let totalQuantity = 0;
    if(carts.length > 0){
        carts.forEach(cart => {
            totalQuantity += cart.quantity;
            let info = allProducts.find(p => String(p.id) === String(cart.product_id));
            if (!info) return;
            let newCart = document.createElement('div');
            newCart.classList.add('item');
            newCart.dataset.id = cart.product_id;
            newCart.innerHTML =  `
                <div class="image"><img src="${info.image}" alt="${info.name}"></div>
                <div class="name">${info.name}</div>
                <div class="totalPrice p">&#8358;${info.price * cart.quantity}</div>
                <div class="quantity">
                    <span class="minus">-</span>
                    <span>${cart.quantity}</span>
                    <span class="plus">+</span>
                </div>
            `;
            listCartHTML.appendChild(newCart);
        });
    }
    iconCartSpan.innerText = totalQuantity;
};

listCartHTML?.addEventListener('click', (event) => {
    let positionClick = event.target;
    if(positionClick.classList.contains('minus') || positionClick.classList.contains('plus')){
        let product_id = positionClick.parentElement.parentElement.dataset.id;
        let type = 'minus';
        if(positionClick.classList.contains('plus')){
            type = 'plus';
        }
        changeQuantity(product_id, type);
    }
})

const changeQuantity = (product_id, type) => {
    let positionItemInCart = carts.findIndex((value) => value.product_id == product_id);
    if(positionItemInCart >= 0){
        switch (type) {
            case 'plus':
                carts[positionItemInCart].quantity = carts[positionItemInCart].quantity + 1;
                break;
            default:
                let valueChange = carts[positionItemInCart].quantity - 1;
                if(valueChange > 0){
                    carts[positionItemInCart].quantity = valueChange;
                }else{
                    carts.splice(positionItemInCart, 1);
                }
                break;
        }
    }
    addCartToMemory();
    addCartToHTML();
}

const pageMap = {
    1: 'products1.json',
    2: 'products2.json',
    3: 'products3.json',
    4: 'products4.json',
    'x': 'productsx.json'
};

function loadProducts(pageNum) {
    let jsonFile = pageMap[pageNum] || pageMap[1];
    fetch(jsonFile)
        .then(response => response.json())
        .then(data => {
            listProducts = data;
            addDataToHTML();
        });
}

// Initial load (page 1)
loadProducts(1);

// Pagination click handler
document.querySelectorAll('.page-btn span').forEach(span => {
    span.addEventListener('click', function() {
        let pageNum = this.getAttribute('data-page');
        if (pageMap[pageNum]) {
            loadProducts(pageNum);
            // Update active page style
            document.querySelectorAll('.page-btn span').forEach(s => {
                s.style.backgroundColor = '';
                s.style.color = '';
            });
            this.style.backgroundColor = 'seagreen';
            this.style.color = '#fff';
        }
    });
});

       // Add to cart.js or a new sort.js
document.querySelector('select').addEventListener('change', function() {
    const value = this.value;
    // Implement sorting logic based on value
    // E.g., sort by price, rating, etc.
    // Re-render product list after sorting
});
        // Add to cart.js or a new search.js
document.querySelectorAll('.search').forEach(input => {
    input.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        document.querySelectorAll('.listProduct .item').forEach(item => {
            const name = item.querySelector('h4').textContent.toLowerCase();
            item.style.display = name.includes(query) ? '' : 'none';
        });
    });
});

// Sorting logic for products1.html

document.querySelector('select')?.addEventListener('change', function() {
    const value = this.value;
    let sortedProducts = [...listProducts];

    if (value === "Sort by Price") {
        sortedProducts.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    } else if (value === "Sort by Rating") {
        sortedProducts.sort((a, b) => {
            const starsA = (typeof a.rating === "string" ? (a.rating.match(/fa-star/g) || []).length : 0);
            const starsB = (typeof b.rating === "string" ? (b.rating.match(/fa-star/g) || []).length : 0);
            return starsB - starsA;
        });
    } else if (value === "Sort by Kit type") {
        // Home kits first, then Away, then others
        sortedProducts.sort((a, b) => {
            const kitA = (a.name || "").toLowerCase();
            const kitB = (b.name || "").toLowerCase();
            if (kitA.includes("home") && !kitB.includes("home")) return -1;
            if (!kitA.includes("home") && kitB.includes("home")) return 1;
            if (kitA.includes("away") && !kitB.includes("away")) return -1;
            if (!kitA.includes("away") && kitB.includes("away")) return 1;
            return 0;
        });
    } else {
        sortedProducts = [...listProducts];
    }

    // Render sorted products
    listProductHTML.innerHTML = '';
    sortedProducts.forEach(product => {
        let newProduct = document.createElement('div');
        newProduct.classList.add('item');
        newProduct.dataset.id = product.id;
        newProduct.innerHTML = `
            <div class="col-4">
            <a><img src="${product.image}" alt="${product.name || ''}"></a>
            <h4>${product.name || ''}</h4>
            <div class="rating">${product.rating || ''}</div>
            <p>&#8358;${product.price || ''}</p>
            <button class="btn addCart"><i class="fa fa-cart-plus"></i></button>
            </div>
        `;
        listProductHTML.appendChild(newProduct);
    });
});

// ...existing code...

// Replace the search logic with this:
document.querySelectorAll('.search').forEach(input => {
    input.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        // Search allProducts instead of current page
        let filteredProducts = allProducts.filter(product =>
            (product.name || '').toLowerCase().includes(query)
        );
        // Render filtered products
        listProductHTML.innerHTML = '';
        filteredProducts.forEach(product => {
            let newProduct = document.createElement('div');
            newProduct.classList.add('item');
            newProduct.dataset.id = product.id;
            newProduct.innerHTML = `
                <div class="col-4">
                    <a><img src="${product.image}" alt="${product.name || ''}"></a>
                    <h4>${product.name || ''}</h4>
                    <div class="rating">${product.rating || ''}</div>
                    <p>&#8358;${product.price || ''}</p>
                    <button class="btn addCart"><i class="fa fa-cart-plus"></i></button>
                </div>
            `;
            listProductHTML.appendChild(newProduct);
        });
        // If search is empty, reload current page
        if (query === '') {
            addDataToHTML();
        }
    });
});
