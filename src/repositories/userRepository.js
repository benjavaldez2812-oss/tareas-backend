import User from '../models/User.js';
export const findByEmail = (email) => User.findOne({ email }).select('+password');
export const findById = (id) => User.findById(id);
export const create = (data) => User.create(data);
export const findByVerifyHash = (hash) =>
  User.findOne({ verifyTokenHash: hash, verifyTokenExpires: { $gt: new Date() } }).select(
    '+verifyTokenHash +verifyTokenExpires'
  );
export const save = (user) => user.save();
