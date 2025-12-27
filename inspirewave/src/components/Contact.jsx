function Contact() {
  return (
    <section id="contact" className="contact-section py-5">
      <div className="container">

        {/* Title */}
        <div className="text-center mb-4">
          <h2 className="fw-bold">Contact Us</h2>
          <p className="text-muted">Stand for Service</p>
        </div>

        <div className="row g-4 align-items-stretch">

          {/* Contact Details */}
          <div className="col-md-6">
            <div className="contact-card p-4 h-100">

              <h5 className="fw-bold mb-3">
                INSPIREWAVE MANAGEMENTS PVT LTD
              </h5>

              <p>
                <i className="bi bi-geo-alt-fill me-2 text-primary"></i>
                Survey No.74, Colony No.1,<br />
                Adarsh Nagar, Dighi,<br />
                Pune – 411015
              </p>

              <p>
                <i className="bi bi-telephone-fill me-2 text-primary"></i>
                <a href="tel:+919175890730">+91 9175890730</a>
              </p>

              <p>
                <i className="bi bi-envelope-fill me-2 text-primary"></i>
                <a href="mailto:admin@inspirewaves.in">
                  admin@inspirewaves.in
                </a>
              </p>

              <p>
                <i className="bi bi-globe me-2 text-primary"></i>
                <a
                  href="https://www.inspirewaves.in"
                  target="_blank"
                  rel="noreferrer"
                >
                  www.inspirewaves.in
                </a>
              </p>

            </div>
          </div>

          {/* Google Map */}
          <div className="col-md-6">
            <div className="contact-card p-2 h-100">
              <iframe
                title="Inspirewave Location"
                src="https://www.google.com/maps?q=Adarsh%20Nagar%20Dighi%20Pune&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "10px", minHeight: "300px" }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
