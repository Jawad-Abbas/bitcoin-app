import './Contact.css'
import React from 'react';


function Contact() {
  return (
    <body>
      <header>
        
        <a href="/home.html"
          ><img src="logo.png" class="logo"
        /></a>
        <nav class="navbar">
          <a href="/root/html/about.html">About</a>
          <a href="/root/html/investment.html">Investment Options</a>
          <a href="/root/html/login.html">Login</a>
        </nav>
      </header>
      <div class="container">
        <form>
          <h1>Contact Us</h1>
          <input type="text" id="firstName" placeholder="First Name" required />
          <input type="text" id="lastName" placeholder="Last Name" required />
          <input type="email" id="email" placeholder="Email" required />
          <input type="tel" id="mobile" placeholder="Mobile" required />
          <h4>Type your message here</h4>
          <textarea></textarea>
          <button id="button">Send</button>
        </form>
      </div>
      <footer class="footer">
        <p class="footer-title">Copyrights @ <span>Jawad Abbas</span></p>
        <div class="social-icons">
          <a href="https://www.instagram.com/jawadabbas45?igsh=amdkejlvdHJ2eHg0&utm_source=qr"><i class="fa-brands fa-instagram"></i></a>
          <a href="#"><i class="fa-brands fa-facebook"></i></a>
          <a href="#"><i class="fa-brands fa-twitter"></i></a>
          <a href="#"><i class="fa-brands fa-discord"></i></a>
        </div>
      </footer>
    </body>
  );
}

export default Contact;