import React from 'react';
import { Link } from 'react-router-dom';
import { BsArrowRight } from 'react-icons/bs';
import './aboutus.css';

const AboutUs = () => {
  const teamMembers = [
    {
      name: "Alex",
      role: "Chief Page-Turner",
      bio: "Loves magical realism & over-highlighting books",
      favoriteGenre: "Magical Realism"
    },
    {
      name: "Sam",
      role: "Review Wizard",
      bio: "Can finish a trilogy in one weekend",
      favoriteGenre: "Fantasy"
    }
    // Add more team members
  ];

  return (
    <div className="about-us-container">
      {/* Hero Section */}
      <section className="about-hero">
        <h1>About ReadersHub</h1>
        <h2 className="tagline">Where Stories Connect Souls</h2>
        <div className="divider-purple" />
      </section>

      {/* Our Story */}
      <section className="story-section">
        <h3>Our Story</h3>
        <p>
          In a world of endless scrolling, we dreamed of a place where book lovers could 
          <strong> pause, share, and discover</strong> meaningful stories. Founded in July 2025, 
          ReadersHub began as a cozy digital nook and grew into a thriving community of 
          <strong> Many readers</strong>.
        </p>
      </section>

      {/* Mission */}
      <section className="mission-section">
        <div className="divider-purple" />
        <h3>Why We Exist</h3>
        <ul className="mission-list">
          <li><strong>Cut through the noise:</strong> No algorithms, just real recommendations.</li>
          <li><strong>Spark conversations:</strong> Every review connects kindred spirits.</li>
          <li><strong>Grow together:</strong> From casual readers to bibliophiles.</li>
        </ul>
        <div className="divider-purple" />
      </section>

      {/* Team */}
      <section className="team-section">
        <h3>Meet the Team</h3>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <h4>{member.name}</h4>
              <p className="role">{member.role}</p>
              <p className="bio">{member.bio}</p>
              <p className="genre">Fav genre: {member.favoriteGenre}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <Link to="/join" className="cta-button">
          Join Our Community <BsArrowRight />
        </Link>
      </section>
    </div>
  );
};

export default AboutUs;