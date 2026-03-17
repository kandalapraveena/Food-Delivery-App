import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import foodData from "../data/foodData";
import "../App.css";

function Menu(){

const navigate = useNavigate();

// load cart from localStorage
const [cart,setCart] = useState(
JSON.parse(localStorage.getItem("cart")) || []
);

// save cart whenever it changes
useEffect(()=>{
localStorage.setItem("cart", JSON.stringify(cart));
},[cart]);

// add item to cart
const addToCart = (item)=>{

const exist = cart.find(x => x.id === item.id);

if(exist){

setCart(cart.map(x =>
x.id === item.id ? {...x, qty: x.qty + 1} : x
));

}else{

setCart([...cart,{...item, qty:1}]);

}

};

return(

<div className="page">

<h2 className="title">Food Menu</h2>

<div className="grid">

{foodData.map(item => (

<div className="card" key={item.id}>

<img src={item.img} alt={item.name} className="foodImg"/>

<h3>{item.name}</h3>

<p className="price">₹{item.price}</p>

<button
className="addBtn"
onClick={()=>addToCart(item)}
>
Add
</button>

</div>

))}

</div>

<div style={{textAlign:"center",marginTop:"20px"}}>

<button
className="cartBtn"
onClick={()=>navigate("/cart")}
>
Go To Cart
</button>

</div>

</div>

)

}

export default Menu;