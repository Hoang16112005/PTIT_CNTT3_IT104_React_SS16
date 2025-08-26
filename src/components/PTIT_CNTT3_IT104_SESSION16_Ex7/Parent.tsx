import React, { Component } from 'react'
import Children from './Children';
import Cart from './Cart';

type State = {
    name: string,
    price: number,
}

type InitialState = {
    products: State[],
}

export default class Parent extends Component<{}, InitialState> {
    constructor(props: {}) {
        super(props);
        this.state = {
            products: [
                {
                    name: "Điện thoại Iphone 7",
                    price: 10000000,
                },
                {
                    name: "Điện thoại Iphone 8",
                    price: 15000000,
                },
                {
                    name: "Điện thoại Iphone X",
                    price: 20000000,
                },
                {
                    name: "Điện thoại Iphone 11",
                    price: 25000000,
                },
            ]
        }
    }
    render() {
        return (
            <div>
                <h1>Danh sách sản phẩm</h1>
                <div style={{display:"flex", gap:"100px"}}>
                    <Children products={this.state.products}></Children>
                    <Cart products={this.state.products}></Cart>
                </div>
            </div>
        )
    }
}