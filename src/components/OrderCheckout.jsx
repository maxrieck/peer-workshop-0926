import React from 'react'

const OrderCheckout = ({ orders }) => {

    const priceTotal = orders.reduce((sum, order) => 
    sum + order.price, 0)


  return (

    <div className='orderCheckout'>
        
        {orders.map((order, index) => (
            <div key={index}>
                <p>{order.size}" - {order.toppings1} {order.toppings2} Pizza - {order.crust} Crust</p>
                <p>{order.price}</p>
            </div>
        ))}

        <h3>Total: ${priceTotal.toFixed(2)}</h3>
        
        <button className='orderButton'>Place Order</button>
    </div>

  )
}

export default OrderCheckout