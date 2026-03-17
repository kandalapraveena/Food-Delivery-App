import { Link } from "react-router-dom";

function Navbar(){

return(

<div className="navbar">

<h2>FoodApp</h2>

<div>

<Link to="/menu">Menu</Link>

<Link to="/cart">Cart</Link>

</div>

</div>

)

}

export default Navbar;