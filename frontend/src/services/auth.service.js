import { authAPI } from './api';

class AuthService {
  signup(fullName, email, phoneNumber, password, confirmPassword) {
    return authAPI.signup({
      fullName,
      email,
      phoneNumber,
      password,
      confirmPassword,
    });
  }

  login(email, password) {
    return authAPI.login({ email, password });
  }

  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    return authAPI.logout().catch(() => {
      // Logout from frontend even if backend fails
    });
  }

  saveTokens(accessToken, refreshToken) {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  }

  saveUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  getAccessToken() {
    return localStorage.getItem('accessToken');
  }

  getRefreshToken() {
    return localStorage.getItem('refreshToken');
  }

  isLoggedIn() {
    return !!this.getAccessToken();
  }

  clearAuth() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  }

  getProfile() {
    return authAPI.getProfile();
  }

  updateProfile(data) {
    return authAPI.updateProfile(data);
  }
}

export default new AuthService();
