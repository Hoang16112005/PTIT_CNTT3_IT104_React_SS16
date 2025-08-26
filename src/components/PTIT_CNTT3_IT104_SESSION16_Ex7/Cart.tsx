import React, { Component } from 'react'

type CartProduct = {
    products:{
        name: string,
        price: number,
    }[];
}

export default class Cart extends Component<CartProduct> {
  render() {
        return (
            <div>
                <h3>Giỏ hàng</h3>
                {this.props.products.map((item, index)=>(
                    <div key={index}>
                        <p><b>{item.name}</b>&#160;&#160;&#160;&#160;&#160;
                        {item.price.toLocaleString()}VNĐ&#160;&#160;&#160;&#160;&#160;
                        <button>+</button>&#160;&#160;&#160;
                        <span>0</span>&#160;&#160;&#160;
                        <button>-</button>
                        </p>
                    </div>
                ))}
                <p><b>Tổng tiền: </b></p>
            </div>
        )
    }
}