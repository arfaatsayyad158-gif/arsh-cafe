
let cart = [];

function addToCart(item){
    cart.push(item);
    document.getElementById('cart-count').textContent = cart.length;
}

function toggleCart(){
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
    displayCartItems();
}

function displayCartItems(){
    const container = document.getElementById('cart-items');
    container.innerHTML = '';
    cart.forEach((item,index)=>{
        const div = document.createElement('div');
        div.className='cart-item';
        div.innerHTML=`<span>${item}</span> <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>`;
        container.appendChild(div);
    });
}

function removeFromCart(index){
    cart.splice(index,1);
    document.getElementById('cart-count').textContent = cart.length;
    displayCartItems();
}

function checkout(){
    if(cart.length===0){ alert("Cart is empty!"); return; }
    alert("Order: "+cart.join(', '));
    cart=[];
    document.getElementById('cart-count').textContent=0;
    toggleCart();
}
function checkout() {
    if(cart.length === 0) { alert("Cart is empty!"); return; }
    const orderDetails = cart.map(item => item.name + " x " + item.qty).join(", ");
    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
        order: orderDetails,
        total: cart.reduce((sum,item)=>sum+item.qty,0)
    }).then(
        () => { alert("Order sent to café!"); cart=[]; updateCart(); },
        (err) => { alert("Error sending order: " + JSON.stringify(err)); }
    );
}