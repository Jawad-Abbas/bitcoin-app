import './style.css'
import React from 'react';


function Home() {
  return (
    <>
      <header>
       
        <a href="#">
          <img src="/logo.png" className="logo" alt="logo" />
        </a>

       <nav className="navbar">
       
       <a href="/about">About</a>
       <a href="/Investment">Investment Options</a>
       <a href="/Contact">Contact</a>
</nav>
      </header>

      <section className="main">
        <div>
          <h2>
            Hello, Its Bitcoin-app <br />
            <span>Investment Company</span>
          </h2>

          <h3>We Build life changing projects</h3>

          <a href="#services" className="main-btn">
            View Our Work
          </a>
        </div>
      </section>

      <section className="cards" id="services">
        <h2 className="title">Services</h2>

        <div className="content">
          <div className="card">
            <div className="icon">
              <i className="fa-solid fa-user-secret"></i>
            </div>
            <div className="info">
              <h3>Tailored investment strategies</h3>
              <p>Offer personalized portfolio management services.</p>
            </div>
          </div>

          <div className="card">
            <div className="icon">
              <i className="fa-solid fa-dollar-sign"></i>
            </div>
            <div className="info">
              <h3>Investment recommendations</h3>
              <p>Offer investment recommendations for cryptocurrencies.</p>
            </div>
          </div>

          <div className="card">
            <div className="icon">
              <i className="fa-solid fa-bitcoin-sign"></i>
            </div>
            <div className="info">
              <h3>Blockchain technology adoption</h3>
              <p>Advise businesses on leveraging blockchain technology.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p className="footer-title">
          Copyrights @ <span>Jawad Abbas</span>
        </p>

        <div className="social-iconss">
          <a href="#"><i className="fa-brands fa-instagram"></i></a>
          <a href="#"><i className="fa-brands fa-facebook"></i></a>
          <a href="#"><i className="fa-brands fa-twitter"></i></a>
        </div>
      </footer>
    </>
  );
}

export default Home;