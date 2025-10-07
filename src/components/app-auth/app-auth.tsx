import { Component, h, State } from '@stencil/core';
import axios from 'axios';

@Component({
  tag: 'app-auth',
  styleUrl: 'app-auth.css',
  shadow: true
})
export class AppAuth {
  @State() username: string = '';
  @State() password: string = '';
  @State() message: string = '';
  @State() isLoggedIn: boolean = true;
  @State() loading: boolean = false;
  @State() isRegisterMode: boolean = false; 
  handleLogin = async () => {
    this.loading = true;
    try {
      const response = await axios.post('http://localhost:8080/auth/login', {
        username: this.username,
        password: this.password,
        role: "ROLE_USER"
      });

      const token = response.data.token;
      localStorage.setItem('jwt', token);

      this.message = 'Login successful!';
      this.isLoggedIn = false;

      // Dispatch events for navigation
      window.dispatchEvent(new CustomEvent('show', { detail: { val: this.isLoggedIn } }));
      window.dispatchEvent(new CustomEvent('navigate', { detail: 'home' }));

    } catch (error: any) {
      if (error.response && error.response.data) {
        this.message = error.response.data.message || 'Login failed!';
      } else {
        this.message = 'Login failed!';
      }
      console.error(error);
    } finally {
      this.loading = false;
    }
  };

  // Register function
  handleRegister = async () => {
    this.loading = true;
    try {
      const response = await axios.post('http://localhost:8080/auth/register', {
        username: this.username,
        password: this.password,
        role: 'ROLE_USER'
      });

      this.message = response.data.message || 'Registration successful!';
      this.isRegisterMode = false; // switch to login after successful register

    } catch (error: any) {
      if (error.response && error.response.data) {
        this.message = error.response.data.message || 'Registration failed!';
      } else {
        this.message = 'Registration failed!';
      }
      console.error(error);
    } finally {
      this.loading = false;
    }
  };

  // Toggle between login and register mode
  toggleMode = () => {
    this.isRegisterMode = !this.isRegisterMode;
    this.message = '';
  };

  render() {
    return (
      <div class="auth-container">
        <h2>{this.isRegisterMode ? 'Register' : 'Login'}</h2>

        <input
          type="text"
          placeholder="Username"
          value={this.username}
          onInput={(e: any) => (this.username = e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={this.password}
          onInput={(e: any) => (this.password = e.target.value)}
        />

        <div class="buttons">
          {this.isRegisterMode ? (
            <button disabled={this.loading} onClick={() => this.handleRegister()}>
              {this.loading ? 'Registering...' : 'Register'}
            </button>
          ) : (
            <button disabled={this.loading} onClick={() => this.handleLogin()}>
              {this.loading ? 'Logging in...' : 'Login'}
            </button>
          )}
        </div>

        <p class="toggle" onClick={this.toggleMode}>
          {this.isRegisterMode
            ? 'Already have an account? Login'
            : "Don't have an account? Register"}
        </p>

        {this.message && <p class="message">{this.message}</p>}
      </div>
    );
  }
}
