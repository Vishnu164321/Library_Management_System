const Book = require('../models/Book');

// @desc    Get all books
// @route   GET /api/books
// @access  Public
const getBooks = async (req, res) => {
  try {
    const books = await Book.find({});
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a book
// @route   POST /api/books
// @access  Private/Admin
const createBook = async (req, res) => {
  const { title, author, isbn, category, coverImage } = req.body;
  try {
    const book = new Book({
      title, author, isbn, category, coverImage
    });
    const createdBook = await book.save();
    res.status(201).json(createdBook);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a book
// @route   PUT /api/books/:id
// @access  Private/Admin
const updateBook = async (req, res) => {
  const { title, author, isbn, status, category, coverImage } = req.body;
  try {
    const book = await Book.findById(req.params.id);
    if (book) {
      book.title = title || book.title;
      book.author = author || book.author;
      book.isbn = isbn || book.isbn;
      book.status = status || book.status;
      book.category = category || book.category;
      book.coverImage = coverImage || book.coverImage;

      const updatedBook = await book.save();
      res.json(updatedBook);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a book
// @route   DELETE /api/books/:id
// @access  Private/Admin
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (book) {
      await book.deleteOne();
      res.json({ message: 'Book removed' });
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Search books using Custom Binary Search
// @route   GET /api/books/search?q=Title
// @access  Public
const searchBooks = async (req, res) => {
  const queryTitle = req.query.q;
  if (!queryTitle) {
    return res.status(400).json({ message: 'Search query is required' });
  }

  try {
    const books = await Book.find({});
    // 1. Sort the books alphabetically by title
    books.sort((a, b) => a.title.toLowerCase().localeCompare(b.title.toLowerCase()));

    // 2. Perform Binary Search
    let left = 0;
    let right = books.length - 1;
    let matchedBook = null;
    const searchLogs = [];

    searchLogs.push(`Started Binary Search for title containing: "${queryTitle}"`);
    searchLogs.push(`Sorted Array contains ${books.length} books.`);

    const lowerQuery = queryTitle.toLowerCase();

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      const midBookTitle = books[mid].title.toLowerCase();
      
      searchLogs.push(`Checking middle index ${mid} (Left: ${left}, Right: ${right})`);
      searchLogs.push(`Title at mid index: "${books[mid].title}"`);

      // Partial match or exact match check
      if (midBookTitle.includes(lowerQuery)) {
        matchedBook = books[mid];
        searchLogs.push(`Match found at index ${mid}: "${books[mid].title}"`);
        break; // Note: for partial matches, binary search might just find one.
      } else if (midBookTitle < lowerQuery) {
        searchLogs.push(`"${books[mid].title}" is alphabetically before query. Moving left boundary to ${mid + 1}`);
        left = mid + 1;
      } else {
        searchLogs.push(`"${books[mid].title}" is alphabetically after query. Moving right boundary to ${mid - 1}`);
        right = mid - 1;
      }
    }

    if (!matchedBook) {
      searchLogs.push(`Query "${queryTitle}" not found in the array.`);
    }

    res.json({
      result: matchedBook,
      logs: searchLogs
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getBooks, createBook, updateBook, deleteBook, searchBooks };
