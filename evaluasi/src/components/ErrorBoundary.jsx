import React, { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Oops, ada yang error</h2>
          <p>Maaf bro, ada yang nggak beres di sini. Coba refresh halaman atau kembali lagi nanti.</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;