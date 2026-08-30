const Expense = require("../models/Expense");

const createExpense = async (req, res) => {
    try {
        const { title, amount, category, description, date } = req.body;
        if(!title || !amount || !category){
            return res.status(400).json({
                message: "Title, amount and category are required"
            });
        };
        
        const expense = await Expense.create({
            title,
            amount,
            category,
            description,
            date
        });

        res.status(201).json({
            message: "Expense created successfully",
            expense
        });
    } catch(error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


const getExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find();
        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({
            message: "Failed to get expenses",
            error: error.message
        });
    }
};

const updateExpense = async (req, res) => {
    try {
        const expense = await Expense.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense updated successfully",
            expense
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update expense",
            error: error.message
        });
    }
};


const deleteExpense = async (req, res) => {
    try {
        const expense = await Expense.findByIdAndDelete(req.params.id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully",
            expense
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete expense",
            error: error.message
        });
    }
};

module.exports = {
    createExpense,
    getExpenses,
    updateExpense,
    deleteExpense
};