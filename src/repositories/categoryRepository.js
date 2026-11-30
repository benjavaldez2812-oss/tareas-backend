import Category from '../models/Category.js';
export const findAll = (user) => Category.find({ user }).sort({ name: 1 });
export const findOne = (id, user) => Category.findOne({ _id: id, user });
export const create = (data) => Category.create(data);
export const update = (id, user, data) =>
  Category.findOneAndUpdate({ _id: id, user }, data, { new: true, runValidators: true });
export const remove = (id, user) => Category.findOneAndDelete({ _id: id, user });
