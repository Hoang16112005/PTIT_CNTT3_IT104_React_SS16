import React, { Component } from 'react'

interface Status {
    isLoggedIn: boolean
}


export default class Ex2 extends Component <{}, Status>{
    constructor(props: {}){
        super(props)
        this.state = {
            isLoggedIn: false
        }
    }

    handleClick = () => {
        this.setState({isLoggedIn:! this.state.isLoggedIn})
    }

  render() {
    return (
      <div>
        {this.state.isLoggedIn ? (
            <div>
                <p>Xin chào User</p>
                <button onClick = {this.handleClick}>Đăng xuất</button>
            </div> 
        ) : <div>
                <p>Vui lòng đăng nhập</p>
                <button onClick = {this.handleClick}>Đăng nhập</button>
            </div>}
      </div>
    )
  }
}
