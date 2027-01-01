import React, { Component } from 'react';
import Error from '../Error/Error';


export default class ErrorBoundry extends Component {
  state = {
    hasError: false
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render () {
    return this.state.hasError ? <Error /> : this.props.children;
  }
};
