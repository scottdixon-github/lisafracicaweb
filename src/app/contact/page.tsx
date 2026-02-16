import Link from "next/link";
import styles from "../page.module.css";

export default function Contact() {
    return (
        <div className={styles.page}>

            <section className={`${styles.hero} section`}>
                <h1 className={styles.heroTitle}>Contact & Scheduling</h1>
                <p className={styles.heroSubtitle}>Start your journey towards wholeness.</p>
            </section>

            <section className="section container">
                <div className={styles.contactGrid}>
                    <div>
                        <h2 className={styles.sectionTitle} style={{ textAlign: 'left' }}>Get In Touch</h2>
                        <p style={{ marginBottom: '30px' }}>
                            For scheduling, questions about services, or insurance inquiries, please fill out the secure form below.
                        </p>

                        {/* Contact Form Placeholder */}
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label htmlFor="name" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Name *</label>
                                <input type="text" id="name" name="name" required style={{ width: '100%', padding: '12px', border: '1px solid #ccc', borderRadius: '4px' }} />
                            </div>
                            <div>
                                <label htmlFor="email" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Email Address *</label>
                                <input type="email" id="email" name="email" required style={{ width: '100%', padding: '12px', border: '1px solid #ccc', borderRadius: '4px' }} />
                            </div>
                            <div>
                                <label htmlFor="phone" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Phone Number</label>
                                <input type="tel" id="phone" name="phone" style={{ width: '100%', padding: '12px', border: '1px solid #ccc', borderRadius: '4px' }} />
                            </div>
                            <div>
                                <label htmlFor="message" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Message *</label>
                                <textarea id="message" name="message" rows={5} required style={{ width: '100%', padding: '12px', border: '1px solid #ccc', borderRadius: '4px' }}></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary">Send Secure Message</button>
                        </form>
                        <p style={{ fontSize: '0.8rem', marginTop: '10px', color: '#666' }}>
                            * This form assumes integration with a HIPAA-compliant email service.
                        </p>
                    </div>

                    <div>
                        <h2 className={styles.sectionTitle} style={{ textAlign: 'left' }}>Insurance & Fees</h2>
                        <div style={{ padding: '30px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
                            <h3 style={{ marginBottom: '15px' }}>In-Network Providers</h3>
                            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '30px' }}>
                                <li style={{ padding: '8px 0', borderBottom: '1px solid #e0e0e0' }}>Aetna</li>
                                <li style={{ padding: '8px 0', borderBottom: '1px solid #e0e0e0' }}>Blue Cross Blue Shield</li>
                                <li style={{ padding: '8px 0', borderBottom: '1px solid #e0e0e0' }}>Cigna</li>
                            </ul>

                            <h3 style={{ marginBottom: '15px' }}>Virtual Practice</h3>
                            <p style={{ marginBottom: '15px' }}>
                                Currently accepting clients residing in:
                            </p>
                            <ul style={{ listStyle: 'none', padding: 0, fontWeight: 'bold' }}>
                                <li>Maryland</li>
                                <li>South Carolina</li>
                            </ul>

                            <div style={{ marginTop: '40px' }}>
                                <a href="#" className="btn btn-secondary" style={{ width: '100%', textAlign: 'center' }}>
                                    Book via Booking Portal (e.g. HelloAlma)
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
