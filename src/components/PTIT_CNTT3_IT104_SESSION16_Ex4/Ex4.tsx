import React, { Component } from 'react'

type InitialState = {
    count: number
}

export default class Ex4 extends Component <{}, InitialState>{
    constructor(props: {}){
        super(props)
        this.state = {
            count: 0
        }
    }
    handleClick = () => {
        this.setState({count: this.state.count+1})
    }
  render() {
    return (
      <div>
        <h3>Click: {this.state.count}</h3>
        <button onClick = {this.handleClick}>Click me</button>
      </div>
    )
  }
}
