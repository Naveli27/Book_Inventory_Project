import React, { useState, useEffect } from 'react';
import { Book, Plus, Edit2, Trash2, X, Search, Calendar, User, BookOpen } from 'lucide-react';

// Mock API service - In production, replace with actual API calls
const BookAPI = {
  async fetchBooks() {
    // Simulating API call with sample data
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            title: "The Midnight Library",
            author: "Matt Haig",
            publishedDate: "2020-08-13",
            publisher: "Canongate Books",
            isbn: "978-1786892737",
            pages: 304,
            genre: "Fiction",
            overview: "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices. Would you have done anything different, if you had the chance to undo your regrets?"
          },
          {
            id: 2,
            title: "Atomic Habits",
            author: "James Clear",
            publishedDate: "2018-10-16",
            publisher: "Avery",
            isbn: "978-0735211292",
            pages: 320,
            genre: "Self-Help",
            overview: "No matter your goals, Atomic Habits offers a proven framework for improving every day. James Clear, one of the world's leading experts on habit formation, reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results."
          },
          {
            id: 3,
            title: "Project Hail Mary",
            author: "Andy Weir",
            publishedDate: "2021-05-04",
            publisher: "Ballantine Books",
            isbn: "978-0593135204",
            pages: 496,
            genre: "Science Fiction",
            overview: "Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish. Except that right now, he doesn't know that. He can't even remember his own name, let alone the nature of his assignment or how to complete it."
          },
          {
            id: 4,
            title: "The Psychology of Money",
            author: "Morgan Housel",
            publishedDate: "2020-09-08",
            publisher: "Harriman House",
            isbn: "978-0857197689",
            pages: 256,
            genre: "Finance",
            overview: "Doing well with money isn't necessarily about what you know. It's about how you behave. And behavior is hard to teach, even to really smart people. Money—investing, personal finance, and business decisions—is typically taught as a math-based field, where data and formulas tell us exactly what to do."
          },
          {
            id: 5,
            title: "Sapiens",
            author: "Yuval Noah Harari",
            publishedDate: "2011-01-01",
            publisher: "Harper",
            isbn: "978-0062316097",
            pages: 443,
            genre: "History",
            overview: "From a renowned historian comes a groundbreaking narrative of humanity's creation and evolution that explores the ways in which biology and history have defined us and enhanced our understanding of what it means to be human."
          }
        ]);
      }, 500);
    });
  },

  async createBook(book) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ ...book, id: Date.now() });
      }, 300);
    });
  },

  async updateBook(id, book) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ ...book, id });
      }, 300);
    });
  },

  async deleteBook(id) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 300);
    });
  }
};

// Main App Component
export default function BookInventoryApp() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create'); // 'create' or 'edit'
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    publishedDate: '',
    publisher: '',
    isbn: '',
    pages: '',
    genre: '',
    overview: ''
  });
  const [formErrors, setFormErrors] = useState({});

  // Load books on mount
  useEffect(() => {
    loadBooks();
  }, []);

  // Filter books based on search
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredBooks(books);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = books.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.genre.toLowerCase().includes(query)
      );
      setFilteredBooks(filtered);
    }
  }, [searchQuery, books]);

  const loadBooks = async () => {
    setLoading(true);
    try {
      const data = await BookAPI.fetchBooks();
      setBooks(data);
      setFilteredBooks(data);
    } catch (error) {
      console.error('Error loading books:', error);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.title.trim()) {
      errors.title = 'Title is required';
    }

    if (!formData.author.trim()) {
      errors.author = 'Author is required';
    }

    if (!formData.publishedDate) {
      errors.publishedDate = 'Published date is required';
    }

    if (!formData.publisher.trim()) {
      errors.publisher = 'Publisher is required';
    }

    if (!formData.isbn.trim()) {
      errors.isbn = 'ISBN is required';
    } else if (!/^[0-9-]+$/.test(formData.isbn)) {
      errors.isbn = 'ISBN should contain only numbers and hyphens';
    }

    if (!formData.pages) {
      errors.pages = 'Number of pages is required';
    } else if (isNaN(formData.pages) || parseInt(formData.pages) <= 0) {
      errors.pages = 'Pages must be a positive number';
    }

    if (!formData.genre.trim()) {
      errors.genre = 'Genre is required';
    }

    if (!formData.overview.trim()) {
      errors.overview = 'Overview is required';
    } else if (formData.overview.trim().length < 50) {
      errors.overview = 'Overview should be at least 50 characters';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreateBook = () => {
    setModalMode('create');
    setFormData({
      title: '',
      author: '',
      publishedDate: '',
      publisher: '',
      isbn: '',
      pages: '',
      genre: '',
      overview: ''
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const handleEditBook = (book) => {
    setModalMode('edit');
    setFormData({
      title: book.title,
      author: book.author,
      publishedDate: book.publishedDate,
      publisher: book.publisher,
      isbn: book.isbn,
      pages: book.pages.toString(),
      genre: book.genre,
      overview: book.overview
    });
    setFormErrors({});
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const handleDeleteBook = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await BookAPI.deleteBook(bookId);
        setBooks(books.filter(book => book.id !== bookId));
      } catch (error) {
        console.error('Error deleting book:', error);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      const bookData = {
        ...formData,
        pages: parseInt(formData.pages)
      };

      if (modalMode === 'create') {
        const newBook = await BookAPI.createBook(bookData);
        setBooks([...books, newBook]);
      } else {
        const updatedBook = await BookAPI.updateBook(selectedBook.id, bookData);
        setBooks(books.map(book => book.id === selectedBook.id ? updatedBook : book));
      }

      setIsModalOpen(false);
      setSelectedBook(null);
    } catch (error) {
      console.error('Error saving book:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const openBookDetails = (book) => {
    setSelectedBook(book);
  };

  const closeBookDetails = () => {
    setSelectedBook(null);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fdfbf7 0%, #f5f1e8 100%)',
      fontFamily: '"Spectral", Georgia, serif',
      color: '#2c1810',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <header style={{
        background: 'linear-gradient(135deg, #8b4513 0%, #a0522d 100%)',
        color: '#fdfbf7',
        padding: '2.5rem 2rem',
        boxShadow: '0 4px 20px rgba(139, 69, 19, 0.3)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: '3px solid #654321'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem',
            flexWrap: 'wrap'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <BookOpen size={40} strokeWidth={1.5} />
              <div>
                <h1 style={{
                  margin: 0,
                  fontSize: '2.5rem',
                  fontWeight: '700',
                  letterSpacing: '-0.02em',
                  fontFamily: '"Playfair Display", Georgia, serif'
                }}>
                  Bibliotheca
                </h1>
                <p style={{
                  margin: '0.25rem 0 0 0',
                  fontSize: '0.95rem',
                  opacity: 0.9,
                  fontStyle: 'italic',
                  letterSpacing: '0.05em'
                }}>
                  Book Inventory Management
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ position: 'relative', maxWidth: '300px', width: '100%' }}>
                <Search style={{
                  position: 'absolute',
                  left: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  opacity: 0.6
                }} size={20} />
                <input
                  type="text"
                  placeholder="Search books..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem 0.75rem 3rem',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '8px',
                    background: 'rgba(255, 255, 255, 0.15)',
                    color: '#fdfbf7',
                    fontSize: '1rem',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    fontFamily: '"Spectral", Georgia, serif'
                  }}
                  onFocus={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.25)';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.5)';
                  }}
                  onBlur={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.15)';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                  }}
                />
              </div>
              
              <button
                onClick={handleCreateBook}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.5rem',
                  background: '#fdfbf7',
                  color: '#8b4513',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  fontFamily: '"Spectral", Georgia, serif',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.3)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
                }}
              >
                <Plus size={20} />
                Add Book
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '3rem 2rem',
        minHeight: 'calc(100vh - 200px)'
      }}>
        {loading ? (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '400px',
            fontSize: '1.5rem',
            color: '#8b4513',
            fontStyle: 'italic'
          }}>
            Loading library...
          </div>
        ) : filteredBooks.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            color: '#8b4513'
          }}>
            <BookOpen size={64} style={{ opacity: 0.3, marginBottom: '1rem' }} />
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '600',
              marginBottom: '0.5rem',
              fontFamily: '"Playfair Display", Georgia, serif'
            }}>
              {searchQuery ? 'No books found' : 'No books in inventory'}
            </h2>
            <p style={{ fontSize: '1.1rem', opacity: 0.7 }}>
              {searchQuery ? 'Try a different search term' : 'Add your first book to get started'}
            </p>
          </div>
        ) : (
          <>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '2rem',
              paddingBottom: '1rem',
              borderBottom: '2px solid #d4c4a8'
            }}>
              <h2 style={{
                fontSize: '1.75rem',
                fontWeight: '600',
                margin: 0,
                fontFamily: '"Playfair Display", Georgia, serif',
                color: '#654321'
              }}>
                Collection Overview
              </h2>
              <div style={{
                fontSize: '1rem',
                color: '#8b4513',
                fontStyle: 'italic'
              }}>
                {filteredBooks.length} {filteredBooks.length === 1 ? 'book' : 'books'}
              </div>
            </div>

            {/* Books Table */}
            <div style={{
              background: 'white',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 8px 32px rgba(139, 69, 19, 0.12)',
              border: '1px solid #e8dcc8'
            }}>
              <div style={{ overflowX: 'auto' }}>
                <table style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: '1rem'
                }}>
                  <thead>
                    <tr style={{
                      background: 'linear-gradient(135deg, #8b4513 0%, #a0522d 100%)',
                      color: '#fdfbf7'
                    }}>
                      <th style={{ padding: '1.25rem 1.5rem', textAlign: 'left', fontWeight: '600', letterSpacing: '0.05em' }}>Title</th>
                      <th style={{ padding: '1.25rem 1.5rem', textAlign: 'left', fontWeight: '600', letterSpacing: '0.05em' }}>Author</th>
                      <th style={{ padding: '1.25rem 1.5rem', textAlign: 'left', fontWeight: '600', letterSpacing: '0.05em' }}>Genre</th>
                      <th style={{ padding: '1.25rem 1.5rem', textAlign: 'left', fontWeight: '600', letterSpacing: '0.05em' }}>Publisher</th>
                      <th style={{ padding: '1.25rem 1.5rem', textAlign: 'center', fontWeight: '600', letterSpacing: '0.05em' }}>Pages</th>
                      <th style={{ padding: '1.25rem 1.5rem', textAlign: 'center', fontWeight: '600', letterSpacing: '0.05em' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBooks.map((book, index) => (
                      <tr
                        key={book.id}
                        style={{
                          borderBottom: '1px solid #f0e8d8',
                          transition: 'all 0.2s ease',
                          cursor: 'pointer',
                          background: index % 2 === 0 ? '#fdfbf7' : 'white'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.background = '#f5efe0';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.background = index % 2 === 0 ? '#fdfbf7' : 'white';
                        }}
                      >
                        <td
                          onClick={() => openBookDetails(book)}
                          style={{
                            padding: '1.25rem 1.5rem',
                            fontWeight: '600',
                            color: '#654321',
                            fontFamily: '"Playfair Display", Georgia, serif',
                            fontSize: '1.05rem'
                          }}
                        >
                          {book.title}
                        </td>
                        <td
                          onClick={() => openBookDetails(book)}
                          style={{ padding: '1.25rem 1.5rem', color: '#8b4513' }}
                        >
                          {book.author}
                        </td>
                        <td
                          onClick={() => openBookDetails(book)}
                          style={{ padding: '1.25rem 1.5rem' }}
                        >
                          <span style={{
                            display: 'inline-block',
                            padding: '0.35rem 0.85rem',
                            background: 'linear-gradient(135deg, #d4a574 0%, #c19a6b 100%)',
                            color: 'white',
                            borderRadius: '20px',
                            fontSize: '0.85rem',
                            fontWeight: '500',
                            letterSpacing: '0.03em'
                          }}>
                            {book.genre}
                          </span>
                        </td>
                        <td
                          onClick={() => openBookDetails(book)}
                          style={{ padding: '1.25rem 1.5rem', color: '#8b4513' }}
                        >
                          {book.publisher}
                        </td>
                        <td
                          onClick={() => openBookDetails(book)}
                          style={{ padding: '1.25rem 1.5rem', textAlign: 'center', fontWeight: '500' }}
                        >
                          {book.pages}
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem' }}>
                          <div style={{
                            display: 'flex',
                            gap: '0.75rem',
                            justifyContent: 'center'
                          }}>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEditBook(book);
                              }}
                              style={{
                                padding: '0.5rem',
                                background: '#4a90e2',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                transition: 'all 0.2s ease'
                              }}
                              onMouseOver={(e) => {
                                e.target.style.background = '#357abd';
                                e.target.style.transform = 'scale(1.1)';
                              }}
                              onMouseOut={(e) => {
                                e.target.style.background = '#4a90e2';
                                e.target.style.transform = 'scale(1)';
                              }}
                              title="Edit book"
                            >
                              <Edit2 size={18} />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteBook(book.id);
                              }}
                              style={{
                                padding: '0.5rem',
                                background: '#e74c3c',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                transition: 'all 0.2s ease'
                              }}
                              onMouseOver={(e) => {
                                e.target.style.background = '#c0392b';
                                e.target.style.transform = 'scale(1.1)';
                              }}
                              onMouseOut={(e) => {
                                e.target.style.background = '#e74c3c';
                                e.target.style.transform = 'scale(1)';
                              }}
                              title="Delete book"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>

      {/* Book Details Modal */}
      {selectedBook && !isModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(44, 24, 16, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '2rem',
            backdropFilter: 'blur(4px)'
          }}
          onClick={closeBookDetails}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'linear-gradient(135deg, #fdfbf7 0%, #f5f1e8 100%)',
              borderRadius: '16px',
              maxWidth: '800px',
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
              border: '3px solid #8b4513',
              position: 'relative'
            }}
          >
            <button
              onClick={closeBookDetails}
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                background: '#8b4513',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                zIndex: 10
              }}
              onMouseOver={(e) => {
                e.target.style.background = '#654321';
                e.target.style.transform = 'rotate(90deg)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = '#8b4513';
                e.target.style.transform = 'rotate(0deg)';
              }}
            >
              <X size={24} />
            </button>

            <div style={{
              background: 'linear-gradient(135deg, #8b4513 0%, #a0522d 100%)',
              padding: '2.5rem',
              borderRadius: '16px 16px 0 0'
            }}>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                color: '#fdfbf7',
                marginBottom: '0.5rem',
                fontFamily: '"Playfair Display", Georgia, serif',
                letterSpacing: '-0.01em'
              }}>
                {selectedBook.title}
              </h2>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#fdfbf7',
                opacity: 0.9,
                fontSize: '1.15rem'
              }}>
                <User size={18} />
                <span style={{ fontStyle: 'italic' }}>{selectedBook.author}</span>
              </div>
            </div>

            <div style={{ padding: '2.5rem' }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
              }}>
                <div style={{
                  padding: '1.25rem',
                  background: 'white',
                  borderRadius: '10px',
                  border: '2px solid #e8dcc8',
                  boxShadow: '0 4px 12px rgba(139, 69, 19, 0.08)'
                }}>
                  <div style={{
                    fontSize: '0.85rem',
                    color: '#8b4513',
                    marginBottom: '0.5rem',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    Published
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '1.05rem',
                    fontWeight: '600',
                    color: '#654321'
                  }}>
                    <Calendar size={18} />
                    {new Date(selectedBook.publishedDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </div>

                <div style={{
                  padding: '1.25rem',
                  background: 'white',
                  borderRadius: '10px',
                  border: '2px solid #e8dcc8',
                  boxShadow: '0 4px 12px rgba(139, 69, 19, 0.08)'
                }}>
                  <div style={{
                    fontSize: '0.85rem',
                    color: '#8b4513',
                    marginBottom: '0.5rem',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    Publisher
                  </div>
                  <div style={{
                    fontSize: '1.05rem',
                    fontWeight: '600',
                    color: '#654321'
                  }}>
                    {selectedBook.publisher}
                  </div>
                </div>

                <div style={{
                  padding: '1.25rem',
                  background: 'white',
                  borderRadius: '10px',
                  border: '2px solid #e8dcc8',
                  boxShadow: '0 4px 12px rgba(139, 69, 19, 0.08)'
                }}>
                  <div style={{
                    fontSize: '0.85rem',
                    color: '#8b4513',
                    marginBottom: '0.5rem',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    Pages
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '1.05rem',
                    fontWeight: '600',
                    color: '#654321'
                  }}>
                    <BookOpen size={18} />
                    {selectedBook.pages}
                  </div>
                </div>

                <div style={{
                  padding: '1.25rem',
                  background: 'white',
                  borderRadius: '10px',
                  border: '2px solid #e8dcc8',
                  boxShadow: '0 4px 12px rgba(139, 69, 19, 0.08)'
                }}>
                  <div style={{
                    fontSize: '0.85rem',
                    color: '#8b4513',
                    marginBottom: '0.5rem',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    ISBN
                  </div>
                  <div style={{
                    fontSize: '1.05rem',
                    fontWeight: '600',
                    color: '#654321',
                    fontFamily: 'monospace'
                  }}>
                    {selectedBook.isbn}
                  </div>
                </div>
              </div>

              <div style={{
                padding: '1.5rem',
                background: 'white',
                borderRadius: '10px',
                border: '2px solid #e8dcc8',
                boxShadow: '0 4px 12px rgba(139, 69, 19, 0.08)'
              }}>
                <h3 style={{
                  fontSize: '1.4rem',
                  fontWeight: '600',
                  marginBottom: '1rem',
                  color: '#654321',
                  fontFamily: '"Playfair Display", Georgia, serif'
                }}>
                  Overview
                </h3>
                <p style={{
                  fontSize: '1.05rem',
                  lineHeight: '1.8',
                  color: '#2c1810',
                  margin: 0
                }}>
                  {selectedBook.overview}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create/Edit Book Modal */}
      {isModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(44, 24, 16, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '2rem',
            backdropFilter: 'blur(4px)'
          }}
          onClick={() => setIsModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'linear-gradient(135deg, #fdfbf7 0%, #f5f1e8 100%)',
              borderRadius: '16px',
              maxWidth: '700px',
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
              border: '3px solid #8b4513'
            }}
          >
            <div style={{
              background: 'linear-gradient(135deg, #8b4513 0%, #a0522d 100%)',
              padding: '2rem',
              borderRadius: '16px 16px 0 0',
              position: 'sticky',
              top: 0,
              zIndex: 10
            }}>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '700',
                color: '#fdfbf7',
                margin: 0,
                fontFamily: '"Playfair Display", Georgia, serif'
              }}>
                {modalMode === 'create' ? 'Add New Book' : 'Edit Book'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} style={{ padding: '2rem' }}>
              <div style={{
                display: 'grid',
                gap: '1.5rem'
              }}>
                {/* Title */}
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    fontWeight: '600',
                    color: '#654321',
                    fontSize: '0.95rem',
                    letterSpacing: '0.03em'
                  }}>
                    Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '0.875rem',
                      border: `2px solid ${formErrors.title ? '#e74c3c' : '#e8dcc8'}`,
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontFamily: '"Spectral", Georgia, serif',
                      outline: 'none',
                      transition: 'border-color 0.2s ease',
                      background: 'white'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#8b4513'}
                    onBlur={(e) => e.target.style.borderColor = formErrors.title ? '#e74c3c' : '#e8dcc8'}
                  />
                  {formErrors.title && (
                    <div style={{ color: '#e74c3c', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                      {formErrors.title}
                    </div>
                  )}
                </div>

                {/* Author */}
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    fontWeight: '600',
                    color: '#654321',
                    fontSize: '0.95rem',
                    letterSpacing: '0.03em'
                  }}>
                    Author *
                  </label>
                  <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '0.875rem',
                      border: `2px solid ${formErrors.author ? '#e74c3c' : '#e8dcc8'}`,
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontFamily: '"Spectral", Georgia, serif',
                      outline: 'none',
                      transition: 'border-color 0.2s ease',
                      background: 'white'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#8b4513'}
                    onBlur={(e) => e.target.style.borderColor = formErrors.author ? '#e74c3c' : '#e8dcc8'}
                  />
                  {formErrors.author && (
                    <div style={{ color: '#e74c3c', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                      {formErrors.author}
                    </div>
                  )}
                </div>

                {/* Published Date & Genre */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem'
                }}>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#654321',
                      fontSize: '0.95rem',
                      letterSpacing: '0.03em'
                    }}>
                      Published Date *
                    </label>
                    <input
                      type="date"
                      name="publishedDate"
                      value={formData.publishedDate}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: `2px solid ${formErrors.publishedDate ? '#e74c3c' : '#e8dcc8'}`,
                        borderRadius: '8px',
                        fontSize: '1rem',
                        fontFamily: '"Spectral", Georgia, serif',
                        outline: 'none',
                        transition: 'border-color 0.2s ease',
                        background: 'white'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#8b4513'}
                      onBlur={(e) => e.target.style.borderColor = formErrors.publishedDate ? '#e74c3c' : '#e8dcc8'}
                    />
                    {formErrors.publishedDate && (
                      <div style={{ color: '#e74c3c', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                        {formErrors.publishedDate}
                      </div>
                    )}
                  </div>

                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#654321',
                      fontSize: '0.95rem',
                      letterSpacing: '0.03em'
                    }}>
                      Genre *
                    </label>
                    <input
                      type="text"
                      name="genre"
                      value={formData.genre}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: `2px solid ${formErrors.genre ? '#e74c3c' : '#e8dcc8'}`,
                        borderRadius: '8px',
                        fontSize: '1rem',
                        fontFamily: '"Spectral", Georgia, serif',
                        outline: 'none',
                        transition: 'border-color 0.2s ease',
                        background: 'white'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#8b4513'}
                      onBlur={(e) => e.target.style.borderColor = formErrors.genre ? '#e74c3c' : '#e8dcc8'}
                    />
                    {formErrors.genre && (
                      <div style={{ color: '#e74c3c', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                        {formErrors.genre}
                      </div>
                    )}
                  </div>
                </div>

                {/* Publisher */}
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    fontWeight: '600',
                    color: '#654321',
                    fontSize: '0.95rem',
                    letterSpacing: '0.03em'
                  }}>
                    Publisher *
                  </label>
                  <input
                    type="text"
                    name="publisher"
                    value={formData.publisher}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '0.875rem',
                      border: `2px solid ${formErrors.publisher ? '#e74c3c' : '#e8dcc8'}`,
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontFamily: '"Spectral", Georgia, serif',
                      outline: 'none',
                      transition: 'border-color 0.2s ease',
                      background: 'white'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#8b4513'}
                    onBlur={(e) => e.target.style.borderColor = formErrors.publisher ? '#e74c3c' : '#e8dcc8'}
                  />
                  {formErrors.publisher && (
                    <div style={{ color: '#e74c3c', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                      {formErrors.publisher}
                    </div>
                  )}
                </div>

                {/* ISBN & Pages */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem'
                }}>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#654321',
                      fontSize: '0.95rem',
                      letterSpacing: '0.03em'
                    }}>
                      ISBN *
                    </label>
                    <input
                      type="text"
                      name="isbn"
                      value={formData.isbn}
                      onChange={handleInputChange}
                      placeholder="978-0-123456-78-9"
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: `2px solid ${formErrors.isbn ? '#e74c3c' : '#e8dcc8'}`,
                        borderRadius: '8px',
                        fontSize: '1rem',
                        fontFamily: '"Spectral", Georgia, serif',
                        outline: 'none',
                        transition: 'border-color 0.2s ease',
                        background: 'white'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#8b4513'}
                      onBlur={(e) => e.target.style.borderColor = formErrors.isbn ? '#e74c3c' : '#e8dcc8'}
                    />
                    {formErrors.isbn && (
                      <div style={{ color: '#e74c3c', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                        {formErrors.isbn}
                      </div>
                    )}
                  </div>

                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#654321',
                      fontSize: '0.95rem',
                      letterSpacing: '0.03em'
                    }}>
                      Pages *
                    </label>
                    <input
                      type="number"
                      name="pages"
                      value={formData.pages}
                      onChange={handleInputChange}
                      min="1"
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: `2px solid ${formErrors.pages ? '#e74c3c' : '#e8dcc8'}`,
                        borderRadius: '8px',
                        fontSize: '1rem',
                        fontFamily: '"Spectral", Georgia, serif',
                        outline: 'none',
                        transition: 'border-color 0.2s ease',
                        background: 'white'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#8b4513'}
                      onBlur={(e) => e.target.style.borderColor = formErrors.pages ? '#e74c3c' : '#e8dcc8'}
                    />
                    {formErrors.pages && (
                      <div style={{ color: '#e74c3c', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                        {formErrors.pages}
                      </div>
                    )}
                  </div>
                </div>

                {/* Overview */}
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    fontWeight: '600',
                    color: '#654321',
                    fontSize: '0.95rem',
                    letterSpacing: '0.03em'
                  }}>
                    Overview * (minimum 50 characters)
                  </label>
                  <textarea
                    name="overview"
                    value={formData.overview}
                    onChange={handleInputChange}
                    rows="5"
                    style={{
                      width: '100%',
                      padding: '0.875rem',
                      border: `2px solid ${formErrors.overview ? '#e74c3c' : '#e8dcc8'}`,
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontFamily: '"Spectral", Georgia, serif',
                      outline: 'none',
                      transition: 'border-color 0.2s ease',
                      background: 'white',
                      resize: 'vertical'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#8b4513'}
                    onBlur={(e) => e.target.style.borderColor = formErrors.overview ? '#e74c3c' : '#e8dcc8'}
                  />
                  {formErrors.overview && (
                    <div style={{ color: '#e74c3c', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                      {formErrors.overview}
                    </div>
                  )}
                  <div style={{
                    fontSize: '0.85rem',
                    color: '#8b4513',
                    marginTop: '0.25rem',
                    fontStyle: 'italic'
                  }}>
                    {formData.overview.length} characters
                  </div>
                </div>
              </div>

              <div style={{
                display: 'flex',
                gap: '1rem',
                marginTop: '2rem',
                paddingTop: '2rem',
                borderTop: '2px solid #e8dcc8'
              }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  style={{
                    flex: 1,
                    padding: '1rem',
                    background: 'white',
                    color: '#8b4513',
                    border: '2px solid #8b4513',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontFamily: '"Spectral", Georgia, serif'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.background = '#f5f1e8';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.background = 'white';
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '1rem',
                    background: 'linear-gradient(135deg, #8b4513 0%, #a0522d 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontFamily: '"Spectral", Georgia, serif',
                    boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 16px rgba(139, 69, 19, 0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 12px rgba(139, 69, 19, 0.3)';
                  }}
                >
                  {modalMode === 'create' ? 'Add Book' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}