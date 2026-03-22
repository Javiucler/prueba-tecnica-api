import { userModel } from '../models/User.js';
import jwt from 'jsonwebtoken';

export const signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const newUser = await userModel.create({ name, email, password });
    const token = signToken(newUser._id);

    res.status(201).json({
      status: 'success',
      token,
      data: { user: { id: newUser._id, name: newUser.name, email: newUser.email } },
    });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Incorrect email or password' });
    }

    const token = signToken(user._id);
    res.status(200).json({ status: 'success', token });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
};
