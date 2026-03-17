import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Cart(){

const navigate = useNavigate();

const [cart,setCart] = useState([]);

useEffect(()=>{

const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

setCart(storedCart);

},[]);


// remove item
const removeItem = (id)=>{

const updatedCart = cart.filter(item => item.id !== id);

setCart(updatedCart);

localStorage.setItem("cart", JSON.stringify(updatedCart));

};


// calculate total
const total = cart.reduce(
(sum,item)=> sum + item.price * item.qty,0
);

return(

<div className="cartContainer">

<h2>Your Cart</h2>

{cart.length === 0 ? (

<p>Your cart is empty</p>

) : (

<>

{cart.map(item => (

<div className="cartBox" key={item.id}>

<img src={item.img} alt={item.name} />

<div className="cartInfo">

<h4>{item.name}</h4>

<p>₹{item.price}</p>

<p>Qty : {item.qty}</p>

</div>

<button
className="removeBtn"
onClick={()=>removeItem(item.id)}
>
Remove
</button>

</div>

))}

<p className="total">Total ₹{total}</p>

<button
className="buyBtn"
onClick={()=>navigate("/address",{state:{total}})}
>
Buy Now
</button>

</>

)}

</div>

)

}

export default Cart;