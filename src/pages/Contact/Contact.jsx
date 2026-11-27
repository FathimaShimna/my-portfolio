
import styles from './Contact.module.css';

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    const subject = form.subject.value;
    const message = form.message.value;

    const mailtoLink = `mailto:fathimashimna8804@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailtoLink;
    form.reset();
  };

  return (
    <section className={styles.contact}>
      <div className={styles.contactHeader}>
        <p className={styles.label}>GET IN TOUCH</p>

        <h1 className={styles.title}>
          Let's Work <span>Together.</span>
        </h1>

        <p className={styles.description}>
          Have a project, opportunity or just want to say hello?
          I'd love to hear from you. Let's create something
          meaningful together.
        </p>
      </div>

      <div className={styles.contactContainer}>
        <div className={styles.contactInfo}>
          <p className={styles.infoLabel}>CONTACT DETAILS</p>

          <h2>Let's Connect</h2>

          <p className={styles.infoDescription}>
            I'm open to new opportunities, collaborations
            and interesting projects.
          </p>

          <div className={styles.infoCard}>
            <span>✉</span>
            <div>
              <h3>Email</h3>
              <a href="mailto:fathimashimna8804@gmail.com">
                fathimashimna8804@gmail.com
              </a>
            </div>
          </div>

          <div className={styles.infoCard}>
            <span>☎</span>
            <div>
              <h3>Phone</h3>
              <a href="tel:+918592961006">
                +91 8592961006
              </a>
            </div>
          </div>

          <div className={styles.infoCard}>
            <span>⌖</span>
            <div>
              <h3>Location</h3>
              <p>Bengaluru, India</p>
            </div>
          </div>

          <div className={styles.infoCard}>
            <span>in</span>
            <div>
              <h3>LinkedIn</h3>
              <a
                href="https://www.linkedin.com/in/fathima-shimna-345217385/"
                target="_blank"
                rel="noreferrer"
              >
                Visit my LinkedIn ↗
              </a>
            </div>
          </div>

          <div className={styles.infoCard}>
            <span>⌘</span>
            <div>
              <h3>GitHub</h3>
              <a
                href="https://github.com/FathimaShimna"
                target="_blank"
                rel="noreferrer"
              >
                Visit my GitHub ↗
              </a>
            </div>
          </div>
        </div>

        <form
          className={styles.contactForm}
          onSubmit={handleSubmit}
        >
          <h2>Send Me a Message</h2>

          <div className={styles.inputGroup}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />
          </div>

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
          />

          <textarea
            name="message"
            placeholder="Tell me about your message..."
            rows="6"
            required
          />

          <button type="submit">
            Send Message →
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
