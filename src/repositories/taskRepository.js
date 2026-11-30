import Task from '../models/Task.js';
export const findAll = (filter) => Task.find(filter).populate('category').sort({ createdAt: -1 });
export const findOne = (id, user) => Task.findOne({ _id: id, user }).populate('category');
export const create = async (data) => (await Task.create(data)).populate('category');
export const update = (id, user, data) =>
  Task.findOneAndUpdate({ _id: id, user }, data, { new: true, runValidators: true }).populate('category');
export const remove = (id, user) => Task.findOneAndDelete({ _id: id, user });
export const unsetCategory = (category, user) => Task.updateMany({ category, user }, { category: null });
