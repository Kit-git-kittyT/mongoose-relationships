const mongoose = require('mongoose');

const subtaskSchema = new mongoose.Schema({
    text: String,
    isComplete: Boolean
})

const todoSchema = new mongoose.Schema({
  text: String,
  isComplete: Boolean,
  subtask: [subtaskSchema]
});

const Todo = mongoose.model('Todo', todoSchema);

module.exports = Todo;