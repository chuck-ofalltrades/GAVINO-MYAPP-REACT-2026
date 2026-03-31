function SocialIcon({ children }) {
  return (
    <li>
      <a href="#">{children}</a>
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="pt-12 bg-gray-800">
      <div className="container">
        <div className="grid grid-cols-1 gap-8 border-b border-b-white/20 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <img className="size-8" src="/apple-touch-icon.webp" alt="logo" />
              <span className="text-xl font-black text-white">MyApp</span>
            </div>
            <p className="text-white/70 mt-4">
              We create digital experiences that help businesses grow and
              succeed in the modern world.
            </p>
          </div>

          <div>
            <h5>Quick Links</h5>
            <ul className="footerLink">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div>
            <h5>Services</h5>
            <ul className="footerLink">
              <li><a href="#services">Web Development</a></li>
              <li><a href="#services">UI/UX Design</a></li>
              <li><a href="#services">SEO Optimization</a></li>
            </ul>
          </div>

          <div>
            <h5>Contact Us</h5>

            <ul className="footerDetail">
              <li>📍</li>
              <li>
                <h6>Address</h6>
                <p>123 Business Avenue</p>
                <p>San Francisco, CA 94107</p>
              </li>
            </ul>

            <ul className="footerDetail">
              <li>📞</li>
              <li>
                <h6>Phone</h6>
                <p>+1 (555) 123-4567</p>
              </li>
            </ul>

            <ul className="footerDetail">
              <li>✉️</li>
              <li>
                <h6>Email</h6>
                <p>hello@myapp.com</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between py-8 text-white/70 md:flex-row">
          <small>&copy; 2025 MyApp. All rights reserved.</small>

          <ul className="footerSocial">
            <SocialIcon>
              <span className="h-6 w-6 inline-flex items-center justify-center">f</span>
            </SocialIcon>
            <SocialIcon>
              <span className="h-6 w-6 inline-flex items-center justify-center">x</span>
            </SocialIcon>
            <SocialIcon>
              <span className="h-6 w-6 inline-flex items-center justify-center">ig</span>
            </SocialIcon>
            <SocialIcon>
              <span className="h-6 w-6 inline-flex items-center justify-center">in</span>
            </SocialIcon>
          </ul>
        </div>
      </div>
    </footer>
  );
}