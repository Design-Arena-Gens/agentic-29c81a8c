'use client'

export default function Home() {
  return (
    <>
      <header className="header">
        <div className="container">
          <nav className="nav">
            <div className="logo">🌐 Global Export Solutions</div>
            <ul className="nav-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="container">
            <h1>Your Gateway to Global Trade</h1>
            <p>Expert export services connecting businesses worldwide with quality products and reliable logistics</p>
            <button className="cta-button">Get Started Today</button>
          </div>
        </section>

        <section id="services" className="services">
          <div className="container">
            <h2 className="section-title">Our Export Services</h2>
            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon">🚢</div>
                <h3>International Shipping</h3>
                <p>Comprehensive logistics solutions with sea, air, and land freight options to deliver your products anywhere in the world.</p>
              </div>
              <div className="service-card">
                <div className="service-icon">📋</div>
                <h3>Customs Clearance</h3>
                <p>Expert handling of all documentation, compliance, and regulatory requirements for smooth international transactions.</p>
              </div>
              <div className="service-card">
                <div className="service-icon">🤝</div>
                <h3>Trade Consulting</h3>
                <p>Strategic guidance on international markets, trade regulations, and business expansion opportunities.</p>
              </div>
              <div className="service-card">
                <div className="service-icon">📦</div>
                <h3>Packaging & Labeling</h3>
                <p>Professional packaging solutions meeting international standards and destination country requirements.</p>
              </div>
              <div className="service-card">
                <div className="service-icon">💼</div>
                <h3>Market Research</h3>
                <p>In-depth analysis of target markets, competition, and pricing strategies for successful exports.</p>
              </div>
              <div className="service-card">
                <div className="service-icon">🔒</div>
                <h3>Quality Assurance</h3>
                <p>Rigorous quality control and inspection processes ensuring products meet international standards.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="container">
            <div className="stats-grid">
              <div className="stat-item">
                <h3>50+</h3>
                <p>Countries Served</p>
              </div>
              <div className="stat-item">
                <h3>1000+</h3>
                <p>Successful Exports</p>
              </div>
              <div className="stat-item">
                <h3>15+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat-item">
                <h3>98%</h3>
                <p>Client Satisfaction</p>
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="products">
          <div className="container">
            <h2 className="section-title">Export Product Categories</h2>
            <div className="products-grid">
              <div className="product-card">
                <div className="product-image">🌾</div>
                <div className="product-info">
                  <h3>Agricultural Products</h3>
                  <p>Fresh produce, grains, and processed food items</p>
                </div>
              </div>
              <div className="product-card">
                <div className="product-image">👕</div>
                <div className="product-info">
                  <h3>Textiles & Apparel</h3>
                  <p>Fabrics, clothing, and fashion accessories</p>
                </div>
              </div>
              <div className="product-card">
                <div className="product-image">⚙️</div>
                <div className="product-info">
                  <h3>Industrial Equipment</h3>
                  <p>Machinery, tools, and manufacturing equipment</p>
                </div>
              </div>
              <div className="product-card">
                <div className="product-image">💻</div>
                <div className="product-info">
                  <h3>Electronics</h3>
                  <p>Consumer electronics and technology products</p>
                </div>
              </div>
              <div className="product-card">
                <div className="product-image">🏗️</div>
                <div className="product-info">
                  <h3>Construction Materials</h3>
                  <p>Building supplies and construction equipment</p>
                </div>
              </div>
              <div className="product-card">
                <div className="product-image">💊</div>
                <div className="product-info">
                  <h3>Pharmaceuticals</h3>
                  <p>Medical supplies and healthcare products</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="container">
            <h2 className="section-title">Get In Touch</h2>
            <div className="contact-content">
              <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for your inquiry! We will contact you soon.'); }}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="company">Company Name</label>
                  <input type="text" id="company" />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" required></textarea>
                </div>
                <button type="submit" className="submit-button">Send Message</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>About Us</h3>
              <p>Global Export Solutions is your trusted partner in international trade, providing comprehensive export services for businesses worldwide.</p>
            </div>
            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul>
                <li>About Us</li>
                <li>Services</li>
                <li>Products</li>
                <li>Contact</li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Contact Info</h3>
              <ul>
                <li>📧 info@globalexport.com</li>
                <li>📞 +1 (555) 123-4567</li>
                <li>📍 123 Trade Street, Commerce City</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Global Export Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
