import './Investment.css';
import React from 'react';

function Investment() {
  return (
    <>
      <header>
        
        <img src="logo.png" className="logo" alt="logo" />

        <nav className="navbar">
          <a href="/">Home</a>
          <a href="/contact">Contact</a>
          <a href="/investment">Investment</a>
        </nav>
      </header>

      <div className="container">
        <div className="investment-wrapper">
          <h1>Investment Options</h1>

          <div className="cards">
            <div className="card">
              <i className="fa-solid fa-money-bill-trend-up"></i>
              <h2>Stocks & Equities</h2>
              <p>Explore company ownership opportunities.</p>
            </div>

            <div className="card">
              <i className="fa-solid fa-building"></i>
              <h2>Fractional Ownership</h2>
              <p>Access high-value assets with small investments.</p>
            </div>

            <div className="card">
              <i className="fa-solid fa-lock"></i>
              <h2>Fixed Income Securities</h2>
              <p>Stable income with bonds and fixed products.</p>
            </div>

            <div className="card">
              <i className="fa-solid fa-chart-simple"></i>
              <h2>Options Trading</h2>
              <p>Hedge risk or speculate on markets.</p>
            </div>

            <div className="card">
              <i className="fa-brands fa-bitcoin"></i>
              <h2>Cryptocurrencies</h2>
              <p>Access decentralized financial markets.</p>
            </div>

            <div className="card">
              <i className="fa-solid fa-microchip"></i>
              <h2>Tech Stocks</h2>
              <p>Invest in innovative technology companies.</p>
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        <p>Copyright @ Jawad Abbas</p>
      </footer>
    </>
  );
}

export default Investment;