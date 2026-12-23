const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    useID: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User',
        required: true,
        index: true,
    },
    title: { type: String, required: true, trim: true },
    completed: { type: Boolean, default: false},
    dueDate: { type: Date, default: null },
    category: { type: String, default: null},
    },
    { timestamps: true }
);

todoSchema.index({ userId: 1, dueDate: 1, createdAt: -1});

export const Todo = mongoose.model('Todo', todoSchema);
