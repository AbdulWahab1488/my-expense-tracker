const mongoose = require("mongoose");

const expenseSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },
        amount: {
            type: Number,
            required: true
        },
        category: {
            type: String,
            required: true,
        },
        description: {
            type: String
        },
        date: {
            type: Date,
            default: Date.now
        },
    },
    {
        timestamps: true,
    }
);

const Expense = mongoose.model("Expense", expenseSchema);
module.exports = Expense;