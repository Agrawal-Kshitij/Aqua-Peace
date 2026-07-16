import ApiError from '../utils/ApiError.js';
import { verifyAccessToken } from '../utils/tokenManager.js';
import User from '../models/User.js';

export const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      throw new ApiError(401, 'No token provided. Please login.');
    }

    const decoded = verifyAccessToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return next(new ApiError(401, 'Token expired. Please login again.'));
    }
    if (error.name === 'JsonWebTokenError') {
      return next(new ApiError(401, 'Invalid token. Please login again.'));
    }
    next(error);
  }
};

export const adminMiddleware = async (req, res, next) => {
  try {
    if (!req.user) {
      throw new ApiError(401, 'Unauthorized. Please login.');
    }

    // Fetch user from database to check role
    const user = await User.findById(req.user.userId);
    
    if (!user) {
      throw new ApiError(404, 'User not found.');
    }

    if (user.role !== 'admin') {
      throw new ApiError(403, 'Access denied. Admin privileges required.');
    }

    req.user.role = user.role;
    next();
  } catch (error) {
    next(error);
  }
};

export const optionalAuth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (token) {
      try {
        const decoded = verifyAccessToken(token);
        req.user = decoded;
      } catch (error) {
        // Token invalid, but that's okay for optional auth
      }
    }
    next();
  } catch (error) {
    next(error);
  }
};

export default authMiddleware;
