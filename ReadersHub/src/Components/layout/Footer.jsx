import React from "react";
import { FaBookOpen, FaInstagram, FaTwitter, FaLinkedin, FaGoodreads } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-1">
      <div className="container">
        <div className="row text-center text-md-start">
          
          {/* Brand Section */}
          <div className="col-md-3 mb-4">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start mb-2">
              <FaBookOpen size={28} className="me-2 text-warning" />
              <h4 className="m-0 text-info">ReadersHub</h4>
            </div>
            <p className="small text-secondary">Your Gateway to Infinite Stories</p>
          </div>

          {/* Explore Links */}
          <div className="col-md-3 mb-4">
            <h5 className="mb-3 text-primary">Explore</h5>
            <ul className="list-unstyled">
              <li><a href="/bestsellers" className="text-light text-decoration-none">Bestsellers</a></li>
              <li><a href="/genres" className="text-light text-decoration-none">Genres</a></li>
              <li><a href="/new-releases" className="text-light text-decoration-none">New Releases</a></li>
              <li><a href="/authors" className="text-light text-decoration-none">Authors</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="col-md-3 mb-4">
            <h5 className="mb-3 text-success">Support</h5>
            <ul className="list-unstyled">
              <li><a href="/contact" className="text-light text-decoration-none">Contact Us</a></li>
              <li><a href="/faq" className="text-light text-decoration-none">FAQs</a></li>
              <li><a href="/privacy" className="text-light text-decoration-none">Privacy Policy</a></li>
              <li><a href="/terms" className="text-light text-decoration-none">Terms of Service</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="col-md-3 mb-4">
            <h5 className="mb-3 text-warning">Follow Us</h5>
            <div className="d-flex justify-content-center justify-content-md-start gap-3 fs-4">
              <a href="https://instagram.com" className="text-danger"><FaInstagram /></a>
              <a href="https://twitter.com" className="text-info"><FaTwitter /></a>
              <a href="https://linkedin.com" className="text-primary"><FaLinkedin /></a>
              <a href="https://goodreads.com" className="text-success"><FaGoodreads /></a>
            </div>
            <p className="small mt-2 text-secondary">Join our community for book lovers!</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center border-top border-secondary pt-3 mt-3">
          <p className="mb-0 small text-muted">
            &copy; {new Date().getFullYear()} ReadersHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
