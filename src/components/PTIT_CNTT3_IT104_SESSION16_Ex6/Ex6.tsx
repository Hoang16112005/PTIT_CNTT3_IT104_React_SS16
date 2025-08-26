import React, { Component } from 'react'

type InitialState ={
    isDarkMode: boolean
}

export default class Ex6 extends Component <{}, InitialState>{
    constructor(props: {}){
        super(props)
        this.state = {
            isDarkMode: false
        }
    }
    handleClick = () => {
        this.setState({isDarkMode:! this.state.isDarkMode})
    }
  render() {
    return (
      <div>
        {this.state.isDarkMode ? (
            <div style={{backgroundColor:"black", color:"white"}}>
                <p>🌙 Chế độ Tối đang bật</p>
                <button onClick={this.handleClick} >Chuyển theme</button>
            </div>
        ):
        <div>
            <p>☀️ Chế độ Sáng đang bật</p>
            <button onClick={this.handleClick}>Chuyển theme</button>
        </div>
        }
      </div>
    )
  }
}
