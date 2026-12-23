const express = require('express');
const mongoose = require('mongoose');
const Todo = require('../models/Todo.js');
const { protect } = require('../middleware/auth.js');

// Creating new mini express app just for routers
const router = express.Router();

// Allow only authenticated users to access
router.use(protect);

function serialiseTodo(doc) {
    return {
        id: doc._id.toString(),
        title: doc.title,
        completed: doc.completed,
        dueDate: doc.dueDate,
        category: doc.category,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
    };
}

// Get all todos for the authenticated user
router.get('/', async (req, res, next) => {
    try {
        const query = { userId: req.user.id };
        if (req.query.date) {
            query.dueDate = String(req.query.date);
        }

        const todos = await Todo.find(query).sort({ createdAt: -1 });
        res.json({ todos: todos.map(serialiseTodo) });
    } catch (error) {
        next(error);
    }
});

// Create a new todo for the authenticated user
router.post('/', async (req, res, next) => {
    try {
        const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
        if (!title) {
            return res.status(400).json({ error: 'Title is required' });
        }

        const newTodo = await Todo.create({
            userId: req.user.id,
            title,
            dueDate: req.body.dueDate ?? null,
            category: req.body.category ?? "default",
        });

        res.status(201).json({ todo: serialiseTodo(newTodo) });
    } catch (error) {
        next(error);
    }
});

// Update a todo for the authenticated user
router.patch("/:id", async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({ error: 'Invalid ID' });
        }

        const updates = {};
        if (typeof req.body.title === 'string') {
            const trimmed = req.body.title.trim();
            if (!trimmed) {
                return res.status(400).json({ error: 'Title cannot be empty' });
            }
            updates.title = trimmed;
        }
        if (typeof req.body.completed === 'boolean') {
            updates.completed = req.body.completed;
        }
        if (req.body.dueDate !== undefined) {
            updates.dueDate = req.body.dueDate;
        }
        if (req.body.category !== undefined) {
            updates.category = req.body.category;
        }

        const todo = await Todo.findOneAndUpdate(
            { _id: id, userId: req.user.id },
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!todo) {
            return res.status(404).json({ error: "Todo not found"});
        }

        res.json({ todo: serialiseTodo(todo) });
    } catch (error) {
        next(error);
    }
})

// Delete a todo for the authenticated user
router.delete("/:id", async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({ error: 'Invalid ID' });
        }

        const deleted = await Todo.findOneAndDelete({ _id: id, userId: req.user.id });
        if (!deleted) {
            return res.status(404).json({ error: "Todo not found"});
        }

        res.status(204).send();
    } catch (error) {
        next(error);
    }
});

export default router;