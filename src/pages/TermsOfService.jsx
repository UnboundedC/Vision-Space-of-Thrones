function TermsOfService() {
  return (
    <div className="page">

      <section className="page-hero">
        <div className="container">
          <h1>Terms of Service</h1>
          <p>Effective Date: January 1, 2025</p>
        </div>
      </section>

      <section className="section">
        <div className="container legal-container">

          <nav className="legal-toc" aria-label="Table of contents">
            <h3>Contents</h3>
            <ol>
              <li><a href="#acceptance">1. Acceptance of Terms</a></li>
              <li><a href="#use">2. Use of Services</a></li>
              <li><a href="#accounts">3. User Accounts</a></li>
              <li><a href="#ip">4. Intellectual Property</a></li>
              <li><a href="#liability">5. Limitation of Liability</a></li>
              <li><a href="#privacy">6. Privacy Policy</a></li>
              <li><a href="#termination">7. Termination</a></li>
              <li><a href="#governing">8. Governing Law</a></li>
              <li><a href="#changes">9. Changes to Terms</a></li>
              <li><a href="#contact-tos">10. Contact Us</a></li>
            </ol>
          </nav>

          <div className="legal-content">

            <section id="acceptance">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing or using any website, product, or service operated by Vision Space of Thrones
                ("Company", "we", "us", or "our"), you agree to be bound by these Terms of Service ("Terms").
                If you do not agree to these Terms, you may not use our services.
              </p>
            </section>

            <section id="use">
              <h2>2. Use of Services</h2>
              <p>You agree to use our services only for lawful purposes and in accordance with these Terms. You must not:</p>
              <ul>
                <li>Use our services in any way that violates applicable local, national, or international law.</li>
                <li>Transmit any unsolicited or unauthorised advertising or promotional material.</li>
                <li>Attempt to gain unauthorised access to any part of our systems or networks.</li>
                <li>Interfere with or disrupt the integrity or performance of our services.</li>
                <li>Engage in any conduct that restricts or inhibits anyone's use or enjoyment of the services.</li>
              </ul>
            </section>

            <section id="accounts">
              <h2>3. User Accounts</h2>
              <p>
                If you create an account with us, you are responsible for maintaining the confidentiality of your
                account credentials and for all activities that occur under your account. You agree to notify us
                immediately of any unauthorised use of your account.
              </p>
            </section>

            <section id="ip">
              <h2>4. Intellectual Property</h2>
              <p>
                All content, trademarks, logos, and intellectual property on our platforms are the exclusive
                property of Vision Space of Thrones or our licensors. You may not reproduce, distribute, or
                create derivative works without our express written consent.
              </p>
            </section>

            <section id="liability">
              <h2>5. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, Vision Space of Thrones shall not be liable for any
                indirect, incidental, special, consequential, or punitive damages, including but not limited to
                loss of profits, data, or goodwill, arising from your use of or inability to use our services.
              </p>
              <p>
                Our total liability to you for any claims arising out of or related to these Terms or our
                services shall not exceed the amount paid by you, if any, for accessing our services during
                the twelve (12) months preceding the claim.
              </p>
            </section>

            <section id="privacy">
              <h2>6. Privacy Policy</h2>
              <p>
                Your use of our services is also governed by our Privacy Policy, which is incorporated into
                these Terms by reference. We are committed to protecting your personal data in accordance with
                applicable data protection legislation.
              </p>
            </section>

            <section id="termination">
              <h2>7. Termination</h2>
              <p>
                We reserve the right to suspend or terminate your access to our services at our sole discretion,
                without notice, for conduct that we believe violates these Terms or is harmful to other users,
                us, or third parties, or for any other reason.
              </p>
            </section>

            <section id="governing">
              <h2>8. Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the State of
                Delaware, United States, without regard to its conflict of law provisions. Any disputes arising
                under these Terms shall be subject to the exclusive jurisdiction of the courts located in Delaware.
              </p>
            </section>

            <section id="changes">
              <h2>9. Changes to Terms</h2>
              <p>
                We reserve the right to modify these Terms at any time. We will provide reasonable notice of any
                significant changes by posting the updated Terms on our website with a revised effective date.
                Your continued use of our services after the effective date constitutes your acceptance of
                the updated Terms.
              </p>
            </section>

            <section id="contact-tos">
              <h2>10. Contact Us</h2>
              <p>If you have any questions about these Terms of Service, please contact us:</p>
              <address>
                <strong>Vision Space of Thrones</strong><br />
                1 Dragon Tower, King's Landing, Westeros 00001<br />
                Email: legal@visionspaceofthrones.com<br />
                Phone: +1 (800) DRAGON-1
              </address>
            </section>

          </div>
        </div>
      </section>

    </div>
  )
}

export default TermsOfService
