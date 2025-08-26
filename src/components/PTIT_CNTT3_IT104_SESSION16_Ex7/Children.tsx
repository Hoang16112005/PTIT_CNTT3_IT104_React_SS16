import React, { Component } from 'react'

type EachProduct = {
    products:{
        name: string,
        price: number,
    }[];
}

export default class Children extends Component<EachProduct> {
    render() {
        return (
            <div style={{display:"flex", gap:"30px"}}>
                {this.props.products.map((item, index)=>(
                    <div key={index}>
                        <p><b>{item.name}</b></p>
                        <p><b>{item.price.toLocaleString()}VND</b></p>
                        <button>Thêm vào giỏ hàng</button>
                    </div>
                ))}
            </div>
        )
    }
}