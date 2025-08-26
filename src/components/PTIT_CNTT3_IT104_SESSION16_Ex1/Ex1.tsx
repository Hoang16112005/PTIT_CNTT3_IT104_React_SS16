import React, { Component } from 'react'

type Subjects = {
    name: string
}

type InitialState = {
    subjects: Subjects[]
}

export default class Ex1 extends Component <{}, InitialState>{
    constructor(props: {}){
        super(props)
        this.state = {
            subjects: [
                {
                    name:"Toán"
                },
                {
                    name: "Văn"
                },
                {
                    name: "Anh"
                },
                {
                    name: "Hóa"
                },
                {
                    name: "Sinh"
                }
            ]
        } 
    }
  render() {
    return (
      <div>
        <h3>Danh sách môn học</h3>
        <div>
            {this.state.subjects.map((item:Subjects, index) => (
                <p key = {index}>{item.name}</p>
            ))}
        </div>
      </div>
    )
  }
}
