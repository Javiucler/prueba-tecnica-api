import { jest, describe, it, expect, beforeEach } from '@jest/globals';

jest.unstable_mockModule('../models/User.js', () => ({
  userModel: {
    findOne: jest.fn(),
    create: jest.fn(),
  },
}));

jest.unstable_mockModule('jsonwebtoken', () => ({
  default: { sign: jest.fn() },
  sign: jest.fn(),
}));

const { login, signup } = await import('./authController.js');
const { userModel } = await import('../models/User.js');
const { default: jwt } = await import('jsonwebtoken');

describe('Auth Controller', () => {
  let req, res, next;

  beforeEach(() => {
    req = { body: {} };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    next = jest.fn();
    jest.clearAllMocks();
    process.env.JWT_SECRET = 'test-secret';
  });

  describe('login', () => {
    it('should return 200 and a token for valid credentials', async () => {
      const mockUser = {
        _id: 'user123',
        comparePassword: jest.fn().mockResolvedValue(true),
      };

      req.body = { email: 'john@example.com', password: 'password123' };
      userModel.findOne.mockResolvedValue(mockUser);

      const signMock = jwt.sign || jwt.default?.sign;
      signMock.mockReturnValue('mocked-token');

      await login(req, res, next);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        status: 'success',
        token: 'mocked-token',
      });
    });

    it('should return 401 if user is not found', async () => {
      req.body = { email: 'wrong@example.com', password: 'password123' };
      userModel.findOne.mockResolvedValue(null);

      await login(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Incorrect email or password',
      });
    });

    it('should return 401 if password does not match', async () => {
      const mockUser = {
        email: 'john@example.com',
        comparePassword: jest.fn().mockResolvedValue(false),
      };

      req.body = { email: 'john@example.com', password: 'wrongpassword' };
      userModel.findOne.mockResolvedValue(mockUser);

      await login(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Incorrect email or password',
      });
    });

    it('should return 500 if an error occurs', async () => {
      userModel.findOne.mockRejectedValue(new Error('DB Error'));
      req.body = { email: 'john@example.com', password: 'password123' };

      await login(req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        status: 'error',
        message: 'DB Error',
      });
    });
  });

  describe('signup', () => {
    it('should return 201 and a token', async () => {
      const mockUser = { _id: '123', name: 'John', email: 'j@j.com' };
      req.body = { name: 'John', email: 'j@j.com', password: 'password' };

      userModel.create.mockResolvedValue(mockUser);

      const signMock = jwt.sign || jwt.default?.sign;
      signMock.mockReturnValue('token');

      await signup(req, res, next);

      expect(res.status).toHaveBeenCalledWith(201);
    });

    it('should return 400 if email already exists', async () => {
      req.body = { name: 'John', email: 'duplicate@j.com', password: 'password' };

      userModel.create.mockRejectedValue(new Error('Email already exists'));

      await signup(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          status: 'error',
          message: 'Email already exists',
        }),
      );
    });
  });
});
