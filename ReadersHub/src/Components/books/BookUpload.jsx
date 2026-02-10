import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Container } from 'react-bootstrap';

const BookUpload = ({
  onUpload,
  initialValues = {
    title: '',
    author: '',
    description: '',
    content: '',
    cover_image: null,
  },
}) => {
  const [formData, setFormData] = useState(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  // ✅ Word count state for description
  const [descriptionWordCount, setDescriptionWordCount] = useState(0);
  const MAX_DESCRIPTION_WORDS = 100;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle description change with word count
  const handleDescriptionChange = (e) => {
    const value = e.target.value;
    const words = value.trim().split(/\s+/).filter(word => word.length > 0);
    const wordCount = value.trim() === '' ? 0 : words.length;
    
    // Only update if within limit
    if (wordCount <= MAX_DESCRIPTION_WORDS) {
      setFormData((prev) => ({ ...prev, description: value }));
      setDescriptionWordCount(wordCount);
    }
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, cover_image: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // ✅ Validate word count before submission
    if (descriptionWordCount > MAX_DESCRIPTION_WORDS) {
      setError(`Description must be ${MAX_DESCRIPTION_WORDS} words or less`);
      return;
    }
    
    setIsSubmitting(true);
    setError('');
    try {
      await onUpload(formData);
      setFormData(initialValues);
      setDescriptionWordCount(0);
    } catch (uploadError) {
      setError(uploadError.message || 'Upload failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    
    <form onSubmit={handleSubmit} className="book-upload-form space-y-4 mx-auto" noValidate>
      {error && (
        <div className="alert alert-danger bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md" role="alert">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          Book Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          placeholder="The Great Gatsby"
        />
      </div>

      <div>
        <label htmlFor="author" className="block text-sm font-medium text-gray-700">
          Author <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="author"
          name="author"
          value={formData.author}
          onChange={handleChange}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          placeholder="F. Scott Fitzgerald"
        />
      </div>

      {/* ✅ UPDATED: Description with Word Counter */}
      <div>
        <div className="flex justify-between items-center mb-1">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <span 
            className={`text-xs font-semibold px-2 py-1 rounded ${
              descriptionWordCount >= MAX_DESCRIPTION_WORDS 
                ? 'bg-red-100 text-red-700' 
                : descriptionWordCount >= MAX_DESCRIPTION_WORDS * 0.9
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-blue-100 text-blue-700'
            }`}
          >
            {descriptionWordCount}/{MAX_DESCRIPTION_WORDS} words
          </span>
        </div>
        <textarea
          id="description"
          name="description"
          rows={3}
          value={formData.description}
          onChange={handleDescriptionChange}
          className={`mt-1 block w-full rounded-md shadow-sm focus:ring-blue-500 ${
            descriptionWordCount >= MAX_DESCRIPTION_WORDS
              ? 'border-red-300 focus:border-red-500'
              : 'border-gray-300 focus:border-blue-500'
          }`}
          placeholder="A classic novel about the American dream..."
        />
        <small className="text-gray-500">
          Brief summary of the book (maximum {MAX_DESCRIPTION_WORDS} words)
        </small>
      </div>

      <div>
        <label htmlFor="cover_image" className="block text-sm font-medium text-gray-700">
          Cover Image <span className="text-red-500">*</span>
        </label>
        <input
          type="file"
          id="cover_image"
          name="cover_image"
          onChange={handleFileChange}
          accept="image/*"
          required
          className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          aria-describedby="cover_imageHelp"
        />
        <small id="cover_imageHelp" className="text-gray-500">
          Supported formats: JPG, PNG, GIF (Max 5MB)
        </small>
      </div>

      {/* ✅ Book Content Field with Instructions */}
      <div>
        <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
          Book Content <span className="text-red-500">*</span>
        </label>
        
        {/* Instructions Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mb-3">
          <h4 className="font-semibold text-blue-900 mb-2 flex items-center text-sm">
            <span className="mr-2">📖</span> How to Format Your Book Chapters
          </h4>
          <ul className="text-xs text-blue-800 space-y-1 ml-4 list-disc">
            <li>Add chapter markers using this format: <code className="bg-blue-100 px-2 py-0.5 rounded text-xs font-mono">[CHAPTER: Your Chapter Title]</code></li>
            <li>Each chapter will automatically start on a new page when readers view your book</li>
            <li>Content will be split into pages (~500 words per page)</li>
            <li>Readers can navigate using the Table of Contents</li>
          </ul>
          
          {/* Example */}
          <div className="mt-3 bg-white p-3 rounded border border-blue-200">
            <p className="text-xs font-semibold text-gray-700 mb-2">Example Format:</p>
            <pre className="text-xs font-mono text-gray-800 whitespace-pre-wrap">
              <span className="text-green-600 font-semibold">[CHAPTER: Chapter 1 - The Beginning]</span>{'\n'}
              <span className="text-gray-600">This is where your first chapter content goes. Write your story here...{'\n\n'}</span>
              <span className="text-green-600 font-semibold">[CHAPTER: Chapter 2 - The Journey]</span>{'\n'}
              <span className="text-gray-600">Second chapter content starts here. Continue your narrative...</span>
            </pre>
          </div>
        </div>

        <textarea
          id="content"
          name="content"
          rows={15}
          value={formData.content}
          onChange={handleChange}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 font-mono text-sm leading-relaxed"
          placeholder="[CHAPTER: Chapter 1 - The Beginning]
Once upon a time, in a land far away...

[CHAPTER: Chapter 2 - The Adventure Begins]
The hero set off on their journey..."
          style={{ minHeight: '300px' }}
        />
        <div className="mt-2 flex items-start">
          <span className="text-blue-500 mr-2">💡</span>
          <small className="text-gray-600">
            <strong>Pro Tip:</strong> Write or paste your complete book content here. Use the chapter markers to organize your book. Each chapter will be displayed beautifully with pagination for your readers.
          </small>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <button
          type="submit"
          disabled={isSubmitting || descriptionWordCount > MAX_DESCRIPTION_WORDS}
          className="w-full inline-flex justify-center items-center rounded-md border border-transparent bg-blue-600 py-3 px-4 text-base font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Uploading Book...
            </>
          ) : (
            <>
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Upload Book
            </>
          )}
        </button>
      </div>

      {/* Help Text at Bottom */}
      <div className="bg-gray-50 border border-gray-200 rounded-md p-4 text-xs text-gray-600">
        <p className="font-semibold mb-2">📚 Publishing Guidelines:</p>
        <ul className="space-y-1 ml-4 list-disc">
          <li>Make sure you have the rights to publish this content</li>
          <li>All fields marked with <span className="text-red-500">*</span> are required</li>
          <li>Your book will be visible to all users once uploaded</li>
          <li>You can edit or delete your book later from your profile</li>
        </ul>
      </div>
    </form>
  );
};

BookUpload.propTypes = {
  onUpload: PropTypes.func.isRequired,
  initialValues: PropTypes.shape({
    title: PropTypes.string,
    author: PropTypes.string,
    description: PropTypes.string,
    content: PropTypes.string,
    cover_image: PropTypes.instanceOf(File),
  }),
};

export default BookUpload;