import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import { generateTokens } from '../utils/tokenManager.js';

export const signup = async (userData) => {
  const { fullName, email, phoneNumber, password } = userData;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(400, 'Email already registered. Please login or use a different email.');
  }

  // Create new user
  const user = new User({
    fullName,
    email,
    phone: phoneNumber,
    password,
  });

  await user.save();

  const { accessToken, refreshToken } = generateTokens(user._id);

  // Save refresh token to database
  user.refreshToken = refreshToken;
  await user.save();

  return {
    user: user.toJSON(),
    tokens: { accessToken, refreshToken },
  };
};

export const login = async (email, password) => {
  // Find user and select password
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  // Check if user is active
  if (!user.isActive) {
    throw new ApiError(403, 'Account has been deactivated');
  }

  // Compare password
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const { accessToken, refreshToken } = generateTokens(user._id);

  // Save refresh token to database
  user.refreshToken = refreshToken;
  await user.save();

  return {
    user: user.toJSON(),
    tokens: { accessToken, refreshToken },
  };
};

export const refreshAccessToken = async (refreshToken, userId) => {
  const user = await User.findById(userId).select('+refreshToken');

  if (!user || user.refreshToken !== refreshToken) {
    throw new ApiError(401, 'Invalid or expired refresh token');
  }

  const { accessToken, refreshToken: newRefreshToken } = generateTokens(user._id);

  // Update refresh token
  user.refreshToken = newRefreshToken;
  await user.save();

  return {
    user: user.toJSON(),
    tokens: { accessToken, refreshToken: newRefreshToken },
  };
};

export const logout = async (userId) => {
  const user = await User.findById(userId);

  if (user) {
    user.refreshToken = undefined;
    await user.save();
  }

  return { message: 'Logged out successfully' };
};

export const getUserProfile = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  return user.toJSON();
};

export const updateUserProfile = async (userId, updateData) => {
  const user = await User.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  return user.toJSON();
};
