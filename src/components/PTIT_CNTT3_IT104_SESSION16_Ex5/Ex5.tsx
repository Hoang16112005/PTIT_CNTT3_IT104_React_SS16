import React, { Component } from 'react';

type State = {
  name: string;
  email: string;
  age: number;
  error: string;
};

export default class extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      name: '',
      email: '',
      age: 0,
      error: '',
    };
  }
  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // validat
  };
  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    this.setState({
      ...this.state,
      [name]: value,
    });
  };
  render() {
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
          <input type="text" placeholder="Tên" onChange={this.handleChange} /> <br />
          <br />
          <input type="text" placeholder="Email" onChange={this.handleChange} />
          <br />
          <br />
          <input type="number" placeholder="Tuổi" onChange={this.handleChange} />
          <br />
          <br />
          <div>
            <button>Gửi </button>
            <button>Xóa tất cả</button>
          </div>
        </form>
        {this.state.error
          ? this.state.error
          : this.state.name && this.state.email && this.state.age
          ? 'hiển thị object'
          : ''}
      </div>
    );
  }
}