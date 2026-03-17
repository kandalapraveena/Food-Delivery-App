import { useLocation } from "react-router-dom";
import { useState } from "react";
import "../App.css";

function Payment(){

const location = useLocation();

const total = location.state?.total || 0;
const address = location.state?.address || "";

const [success,setSuccess] = useState(false);

const handlePayment = () => {
setSuccess(true);
localStorage.removeItem("cart");
};

return(

<div className="paymentPage">

{!success ? (

<div className="paymentCard">

<h2>Payment</h2>

<p>Amount : ₹{total}</p>

<p><b>Address:</b> {address}</p>

<button className="payBtn" onClick={handlePayment}>
Pay Now
</button>

</div>

) : (

<div className="successOverlay">

<div className="successPopup">

<div className="tick">✔</div>

<h2>Payment Successful</h2>

<p>Order Placed Successfully</p>

<p>Amount Paid ₹{total}</p>

</div>

</div>

)}

</div>

)

}

export default Payment;