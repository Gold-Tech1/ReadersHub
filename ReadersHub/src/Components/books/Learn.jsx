import React from 'react';
import './learn.css';

const Learn = () => {
  return (
    <div className="learn-container">
      <div className="learn-title-box">
        <div className="learn-title-content">
          <img src="/logo.png" alt="ReadersHub Logo" className="learn-logo" />
          <h1 className="learn-title"> Learn and Read more with ReadersHub Team</h1>
        </div>
      </div>

      <section className="learn-section">
        <h2>Reading Guides & Tips</h2>
        <ul>
          <li>Speed reading techniques</li>
          <li>How to start a book club</li>
          <li>Genre breakdowns: What to expect from each</li>
        </ul>
      </section>

      <section className="learn-section">
        <h2>Author Spotlights</h2>
        <ul>
          <li>Interviews with featured authors</li>
          <li>Behind-the-scenes writing processes</li>
          <li>Author pairings: If you liked X, try Y</li>
        </ul>
      </section>

      <section className="learn-section">
        <h2>Writing Resources</h2>
        <ul>
          <li>Tips for aspiring writers</li>
          <li>Publishing 101: Traditional vs. Self-publishing</li>
          <li>Weekly writing prompts</li>
        </ul>
      </section>

      <section className="learn-section">
        <h2>Reading Challenges</h2>
        <ul>
          <li>Monthly goals & badges</li>
          <li>Genre completion achievements</li>
          <li>Shareable reading logs</li>
        </ul>
      </section>
    </div>
  );
};

export default Learn;
