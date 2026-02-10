import api from './api';

const books = {
  getBooks: async (query = '', page = 1, limit = 10) => {
    try {
      const params = { q: query, page, limit };
      const response = await api.get('/books', { params });
      return {
        results: response.books || [],
        total: response.total || 0,
        page: response.page || page,
        totalPages: Math.ceil((response.total || 0) / limit),
      };
    } catch (error) {
      throw new Error(error || 'Failed to fetch books');
    }
  },

  getBookById: async (id) => {
    try {
      const response = await api.get(`/books/${id}`);
      return response.book;
    } catch (error) {
      throw new Error(error || 'Failed to fetch book details');
    }
  },

  addBook: async (bookData) => {
    try {
      const formData = new FormData();
      Object.entries(bookData).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          formData.append(key, value);
        }
      });
      const response = await api.post('/books', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.book;
    } catch (error) {
      throw new Error(error || 'Failed to add book');
    }
  },

  updateBook: async (id, bookData) => {
    try {
      const response = await api.patch(`/books/${id}`, bookData);
      return response.book;
    } catch (error) {
      throw new Error(error || 'Failed to update book');
    }
  },

  deleteBook: async (id) => {
    try {
      await api.delete(`/books/${id}`);
      return id;
    } catch (error) {
      throw new Error(error || 'Failed to delete book');
    }
  },

  searchBooks: async (query, page = 1) => {
    try {
      const response = await api.get('/books/search', {
        params: { q: query, page },
      });
      return response.results || [];
    } catch (error) {
      throw new Error(error || 'Failed to search books');
    }
  },

  // Extra useful helper: fetch featured books (used on HomePage)
  getFeaturedBooks: async () => {
    try {
      const response = await api.get('/books/featured');
      return response.books || [];
    } catch (error) {
      throw new Error(error || 'Failed to fetch featured books');
    }
  },

  // Extra useful helper: fetch similar books by book id (used on BookDetailsPage)
  getSimilarBooks: async (id) => {
    try {
      const response = await api.get(`/books/${id}/similar`);
      return response.books || [];
    } catch (error) {
      throw new Error(error || 'Failed to fetch similar books');
    }
  },
};

export default books;
