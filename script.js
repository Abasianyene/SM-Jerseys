//screen size change
var MenuItems = document.getElementById("MenuItems");

MenuItems.style.maxHeight = "0px";
function menutoggle(){
    if(MenuItems.style.maxHeight == "0px")
{
    MenuItems.style.maxHeight = "200px";
}
else
{
    MenuItems.style.maxHeight = "0px";
}
}

//image change
const slider = 
document.querySelector('.slider');
const images = slider.children;
let index = 0;

function slideImages(){
    for (let i=0; i < images.length; i++){
        images[i].classList.remove('active');
    }
    images[index].classList.add('active');
    index = (index + 1) %
    images.length;
    setTimeout(slideImages, 1700);
}
slideImages();

//add to cart
let iconCart = document.querySelector('.cart-icon');
    let closeCart = document.querySelector('.close');
    let body = document.querySelector('body');
    let listProductHTML = document.querySelector('.listProduct');
    let listCartHTML = document.querySelector('.listCart')
    let iconCartSpan = document.querySelector('.cart-icon span');

    let listProducts = [];
    let carts = [];

        iconCart.addEventListener('click', () => {
            body.classList.toggle('showCart')
        })

        closeCart.addEventListener('click', () => {
            body.classList.toggle('showCart')
        })

        const addDataToHTML = () => {
            listProductHTML.innerHTML = '';
            if(listProducts.length > 0){
                listProducts.forEach(product => {
                    let newProduct = document.createElement('div');
                    newProduct.classList.add('item');
                    newProduct.dataset.id = product.id;
                    newProduct.innerHTML = `
                    <a href="newcastle_home-details.html"><img src="${product.image}"></a>
            <h4>${product.name}</h4>
             <div class="rating">${product.rating}</div>
            <p>&#8358;${product.price}</p>
            <button class="btn addCart"><i class="fa fa-cart-plus"></i></button>
            `;
            listProductHTML.appendChild(newProduct);
                })
            }
        }
        listProductHTML.addEventListener('click', (event) => {
            let positionClick = event.target;
            if(positionClick.classList.contains('addCart')){
                let product_id = positionClick.parentElement.dataset.id;
                addToCart(product_id);
            }
        })

        const addToCart = (product_id) => {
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
            console.log(carts);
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
                    totalQuantity = totalQuantity + cart.quantity;
                    let newCart = document.createElement('div');
                    newCart.classList.add('item');
                    newCart.dataset.id = cart.product_id;
                    let positionProduct = listProducts.findIndex((value) => value.id == cart.product_id);
                    let info = listProducts[positionProduct];
                    newCart.innerHTML =  `
                    <div class="image"><img src="${info.image}"></div>
            <div class="name">${info.name}</div>
            <div class="totalPrice p">&#8358;${info.price *cart.quantity}</div>
            <div class="quantity">
                <span class="minus">-</span>
                <span>${cart.quantity}</span>
                <span class="plus">+</span>
            </div>
            `;
            listCartHTML.appendChild(newCart);
                })
            }
            iconCartSpan.innerText = totalQuantity;
        }

        listCartHTML.addEventListener('click', (event) => {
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

        const initApp = () => {
            fetch('index.json')
            .then(response => response.json())
            .then(data => {
                listProducts = data;
                addDataToHTML();

                if(localStorage.getItem('cart')){
                    carts = JSON.parse(localStorage.getItem('cart'));
                    addCartToHTML();
                }
            })
    }
    initApp();



    //cookie
    setCookie = (cName, cValue, expDays) => {
        let date = new Date();
        date.setTime(date.getTime() + (expDays * 24 * 60 * 60 * 1000));
        const expires = "expires=" + date.toUTCString();
        document.cookie = cName + "=" + cValue + ";" + expires + "; path=/";
    }

    getCookie = (cName) => {
        const name = cName + "=";
        const cDecoded = decodeURIComponent(document.cookie);
        const cArr = cDecoded.split("; ");
        let value;
        cArr.forEach(val => {
            if(val.indexOf(name) ===0) value = val.substring(name.length);
        })

        return value;
    }

    document.querySelector("#cookies-btn").addEventListener("click", () => {
        document.querySelector("#cookies").style.display = "none";
        setCookie("cookie", true, 30);
    }) 

    cookieMessage = () => {
        if(!getCookie("cookie"))
        document.querySelector("#cookies").style.display = "block";
    }

    window.addEventListener("load, cookieMessage");