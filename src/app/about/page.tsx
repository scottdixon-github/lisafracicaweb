import Image from "next/image";
import Link from "next/link";
import styles from "../page.module.css";
import aboutStyles from "./about.module.css";

export default function About() {
    return (
        <div className={styles.page}>
            <section className={`${styles.hero} section`}>
                <h1 className={styles.heroTitle}>About Lisa Fracica</h1>
            </section>

            <section className="section container">
                <div className={aboutStyles.splitSection}>

                    {/* Image Container */}
                    <div className={aboutStyles.imageContainer}>
                        <Image
                            src="/Cropped internet size.avif"
                            alt="Lisa Fracica"
                            width={400}
                            height={400}
                            className={aboutStyles.imageStyle}
                        />
                    </div>

                    {/* Text Container */}
                    <div className={aboutStyles.textContainer}>
                        <h2 className={styles.sectionTitle} style={{ textAlign: 'left' }}>Dual Identity as Clinician and Artist</h2>
                        <p className={aboutStyles.credentialText}>
                            MA, MFA, MS, LCPC, LPC, LCPAT, ATR-BC
                        </p>
                        <p>
                            Lisa Fracica brings a unique perspective to therapy, holding degrees in both fine arts and clinical psychology. As an award-winning artist and a PhD candidate, she bridges the gap between creative expression and scientific understanding of the mind.
                        </p>
                        <br />
                        <p>
                            Her journey began in the studio, where she discovered the transformative power of art. This led her to pursue extensive training in Art Therapy and Mind-Body Medicine, culminating in her specialized practice today.
                        </p>
                    </div>
                </div>
            </section>

            <section className="section container" style={{ backgroundColor: '#f9f9f9', textAlign: 'center' }}>
                <h2 className={styles.sectionTitle}>Credentials & Experience</h2>
                <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ marginBottom: '10px' }}><strong>LCPC:</strong> Licensed Clinical Professional Counselor (Maryland)</li>
                        <li style={{ marginBottom: '10px' }}><strong>LPC:</strong> Licensed Professional Counselor (South Carolina)</li>
                        <li style={{ marginBottom: '10px' }}><strong>LCPAT:</strong> Licensed Clinical Professional Art Therapist</li>
                        <li style={{ marginBottom: '10px' }}><strong>MS:</strong> Master of Science in Mind-Body Medicine</li>
                        <li style={{ marginBottom: '10px' }}><strong>ATR-BC:</strong> Board Certified Art Therapist</li>
                        <li style={{ marginBottom: '10px' }}><strong>MA:</strong> Master of Arts in Art Therapy</li>
                        <li style={{ marginBottom: '10px' }}><strong>MFA:</strong> Master of Fine Arts</li>
                    </ul>
                </div>
            </section>

            <div style={{ textAlign: 'center', margin: '40px 0' }}>
                <Link href="/contact" className="btn btn-primary">Work With Me</Link>
            </div>
        </div>
    );
}
