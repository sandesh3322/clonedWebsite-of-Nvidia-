"use client";

import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn,FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      {/* Links Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Information */}
        <div>
          <h3 className="font-bold text-lg mb-4">Company Information</h3>
          <ul className="space-y-2 text-green-500">
            <li><a href="#about-us">About Us</a></li>
            <li><a href="#company-overview">Company Overview</a></li>
            <li><a href="#investors">Investors</a></li>
            <li><a href="#venture-capital">Venture Capital (NVentures)</a></li>
            <li><a href="#foundation">NVIDIA Foundation</a></li>
            <li><a href="#research">Research</a></li>
            <li><a href="#sustainability">Corporate Sustainability</a></li>
            <li><a href="#technologies">Technologies</a></li>
            <li><a href="#careers">Careers</a></li>
          </ul>
        </div>

        {/* News and Events */}
        <div>
          <h3 className="font-bold text-lg mb-4">News and Events</h3>
          <ul className="space-y-2 text-green-500">
            <li><a href="#newsroom">Newsroom</a></li>
            <li><a href="#company-blog">Company Blog</a></li>
            <li><a href="#technical-blog">Technical Blog</a></li>
            <li><a href="#webinars">Webinars</a></li>
            <li><a href="#stay-informed">Stay Informed</a></li>
            <li><a href="#events-calendar">Events Calendar</a></li>
            <li><a href="#gtc-ai">GTC AI Conference</a></li>
            <li><a href="#nvidia-on-demand">NVIDIA On-Demand</a></li>
          </ul>
        </div>

        {/* Popular Links */}
        <div>
          <h3 className="font-bold text-lg mb-4">Popular Links</h3>
          <ul className="space-y-2 text-green-500">
            <li><a href="#developers">Developers</a></li>
            <li><a href="#partners">Partners</a></li>
            <li><a href="#executive-insights">Executive Insights</a></li>
            <li><a href="#startups-vcs">Startups and VCs</a></li>
            <li><a href="#connect-isvs">NVIDIA Connect for ISVs</a></li>
            <li><a href="#documentation">Documentation</a></li>
            <li><a href="#training">Technical Training</a></li>
            <li><a href="#services">Professional Services for Data Science</a></li>
          </ul>
        </div>
      </div>

      {/* Newsletter & Social */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:justify-between items-center gap-4 border-t border-gray-800">
        {/* Newsletter */}
        <div className="flex items-center gap-4">
          <div className="text-green-500">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-18 0v8a2 2 0 002 2h14a2 2 0 002-2V8m-18 0L12 13l7-5"/>
            </svg>
          </div>
          <span>Sign Up for NVIDIA News</span>
          <button className="bg-green-500 text-black px-4 py-2 rounded font-semibold hover:bg-green-600 transition-colors">
            Subscribe
          </button>
        </div>

        {/* Social */}
        <div className="flex items-center gap-4 text-gray-400">
          <span>Follow NVIDIA</span>
          <FaFacebookF size={20} className="hover:text-green-500 transition-colors cursor-pointer" />
          <FaInstagram size={20} className="hover:text-green-500 transition-colors cursor-pointer" />
          <FaLinkedinIn size={20} className="hover:text-green-500 transition-colors cursor-pointer" />
          <FaTwitter size={20} className="hover:text-green-500 transition-colors cursor-pointer" />
          <FaYoutube size={20} className="hover:text-green-500 transition-colors cursor-pointer" />
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-gray-400 text-sm flex flex-col md:flex-row justify-between items-center border-t border-gray-800">
        <div className="flex items-center gap-2 mb-2 md:mb-0">
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/21/NVIDIA_logo.svg" alt="NVIDIA Logo" className="h-5" />
          <span>© 2025 NVIDIA Corporation</span>
        </div>
        <div className="flex flex-wrap gap-4">
          <a href="#privacy">Privacy Policy</a>
          <a href="#choices">Your Privacy Choices</a>
          <a href="#terms">Terms of Service</a>
          <a href="#accessibility">Accessibility</a>
          <a href="#corporate">Corporate Policies</a>
          <a href="#security">Product Security</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
