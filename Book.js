const Transaction = require('../models/Transaction');
const Book = require('../models/Book');

// @desc    Issue a book
// @route   POST /api/transactions/issue
// @access  Private
const issueBook = async (req, res) => {
  const { bookId, dueDate } = req.body;
  try {
    const book = await Book.findById(bookId);
    if (!book || book.status === 'Issued') {
      return res.status(400).json({ message: 'Book is not available' });
    }

    const transaction = new Transaction({
      user: req.user._id,
      book: bookId,
      dueDate
    });

    await transaction.save();

    // Update book status
    book.status = 'Issued';
    await book.save();

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Return a book
// @route   POST /api/transactions/return
// @access  Private
const returnBook = async (req, res) => {
  const { transactionId } = req.body;
  try {
    const transaction = await Transaction.findById(transactionId);
    if (!transaction || transaction.status === 'Returned') {
      return res.status(400).json({ message: 'Invalid transaction' });
    }

    transaction.status = 'Returned';
    transaction.returnDate = Date.now();
    await transaction.save();

    const book = await Book.findById(transaction.book);
    book.status = 'Available';
    await book.save();

    res.json({ message: 'Book returned successfully', transaction });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's transactions
// @route   GET /api/transactions/my
// @access  Private
const getMyTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id }).populate('book', 'title author coverImage');
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all transactions
// @route   GET /api/transactions
// @access  Private/Admin
const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({}).populate('user', 'name email').populate('book', 'title author');
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { issueBook, returnBook, getMyTransactions, getAllTransactions };
