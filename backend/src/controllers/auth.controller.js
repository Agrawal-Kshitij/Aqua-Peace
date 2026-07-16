import asyncErrorWrapper from '../middleware/asyncErrorWrapper.js';
import ApiResponse from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';
import * as authService from '../services/auth.service.js';
import authValidation from '../validations/auth.validation.js';

export const signup = asyncErrorWrapper(async (req, res) => {
  const { error, value } = authValidation.signup.validate(req.body);

  if (error) {
    throw new ApiError(400, error.details[0].message);
  }

  const result = await authService.signup({
    fullName: value.fullName,
    email: value.email,
    phoneNumber: value.phoneNumber,
    password: value.password,
  });

  res.status(201).json(
    new ApiResponse(
      201,
      {
        user: result.user,
        accessToken: result.tokens.accessToken,
        refreshToken: result.tokens.refreshToken,
      },
      'User registered successfully'
    )
  );
});

export const login = asyncErrorWrapper(async (req, res) => {
  const { error, value } = authValidation.login.validate(req.body);

  if (error) {
    throw new ApiError(400, error.details[0].message);
  }

  const result = await authService.login(value.email, value.password);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        user: result.user,
        accessToken: result.tokens.accessToken,
        refreshToken: result.tokens.refreshToken,
      },
      'Login successful'
    )
  );
});

export const refreshToken = asyncErrorWrapper(async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    throw new ApiError(400, 'Refresh token is required');
  }

  const result = await authService.refreshAccessToken(refreshToken, req.user.userId);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        user: result.user,
        accessToken: result.tokens.accessToken,
        refreshToken: result.tokens.refreshToken,
      },
      'Token refreshed successfully'
    )
  );
});

export const logout = asyncErrorWrapper(async (req, res) => {
  await authService.logout(req.user.userId);

  res.status(200).json(
    new ApiResponse(200, null, 'Logged out successfully')
  );
});

export const getProfile = asyncErrorWrapper(async (req, res) => {
  const user = await authService.getUserProfile(req.user.userId);

  res.status(200).json(
    new ApiResponse(200, user, 'User profile retrieved successfully')
  );
});

export const updateProfile = asyncErrorWrapper(async (req, res) => {
  const { error, value } = authValidation.updateProfile.validate(req.body);

  if (error) {
    throw new ApiError(400, error.details[0].message);
  }

  // Map field names
  const updateData = {
    fullName: value.fullName,
    phone: value.phoneNumber,
    address: value.address,
    city: value.city,
    state: value.state,
    pincode: value.pincode,
  };

  // Remove undefined fields
  Object.keys(updateData).forEach(key => updateData[key] === undefined && delete updateData[key]);

  const user = await authService.updateUserProfile(req.user.userId, updateData);

  res.status(200).json(
    new ApiResponse(200, user, 'User profile updated successfully')
  );
});
