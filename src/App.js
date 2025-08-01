
import './App.css';

import React, { Component } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      mode: 'dark'
    };
  }

  toggleMode = () => {
    this.setState({
      mode: this.state.mode === 'light' ? 'dark' : 'light'
    });
  };

  componentDidUpdate() {
    document.body.style.backgroundColor = this.state.mode === 'dark' ? '#103579ff' : 'white';
    document.body.style.color = this.state.mode === 'dark' ? 'white' : 'black';
  }
  render() {
    return (
      <div className={this.state.mode === 'dark' ? 'dark-mode' : 'light-mode'}>
        <Navbar mode={this.state.mode} toggleMode={this.toggleMode} />
        
        <News pageSize={6}/>

      </div>
    )
  }
}


