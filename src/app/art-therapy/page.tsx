import Link from "next/link";
import styles from "../page.module.css";

export default function ArtTherapy() {
    return (
        <div className={styles.page}>
            <section className={`${styles.hero} section`}>
                <h1 className={styles.heroTitle}>Art Therapy & MARI</h1>
            </section>

            <section className="section container">
                <div className={styles.card} style={{ background: 'var(--gradient-blue-gray)', textAlign: 'center', padding: '40px' }}>
                    <h2 className={styles.sectionTitle} style={{ textAlign: 'center' }}>Visual Expression: A Window into the Unconscious</h2>
                    <div style={{ marginBottom: '30px' }}>
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold', fontStyle: 'italic', display: 'block', marginBottom: '20px' }}>
                            "No art experience is required—just a willingness to explore."
                        </span>
                    </div>
                    <p style={{ margin: '0 auto', maxWidth: '800px' }}>
                        Art therapy is not an art class. We are not judging your artistic ability. Instead, we use colors, shapes, and textures to bypass the limitations of language and access deeper emotional truths.
                    </p>
                </div>
            </section>

            <section className="section container" style={{ background: 'var(--gradient-blue-gray)', padding: '60px 20px', borderRadius: '10px' }}>
                <h2 className={styles.sectionTitle} style={{ textAlign: 'center' }}>Session Structure</h2>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
                    <div className={styles.card} style={{ flex: 1, minWidth: '300px', textAlign: 'center', padding: '40px' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🗣️</div>
                        <h3 className="artistic-accent" style={{ fontSize: '1.5rem', marginBottom: '5px' }}>30 Minutes</h3>
                        <p style={{ fontWeight: 'bold', marginBottom: '15px' }}>Talk Therapy</p>
                        <p style={{ fontSize: '1rem', opacity: 0.9 }}>We discuss your current challenges, process emotions, and set intentions.</p>
                    </div>
                    <div className={styles.card} style={{ flex: 1, minWidth: '300px', textAlign: 'center', padding: '40px' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🎨</div>
                        <h3 className="artistic-accent" style={{ fontSize: '1.5rem', marginBottom: '5px' }}>25 Minutes</h3>
                        <p style={{ fontWeight: 'bold', marginBottom: '15px' }}>Art Creation</p>
                        <p style={{ fontSize: '1rem', opacity: 0.9 }}>Guided or spontaneous art-making using simple materials to express what was discussed or discover new insights.</p>
                    </div>
                </div>
                <p style={{ textAlign: 'center', marginTop: '40px', fontStyle: 'italic', fontSize: '1.1rem', maxWidth: '600px', margin: '40px auto 0' }}>
                    This structure ensures both cognitive understanding and emotional processing.
                </p>
            </section>

            <section className="section container">
                <h2 className={styles.sectionTitle}>The MARI® (Mandala Assessment Research Instrument)</h2>
                <p>
                    The MARI is a comprehensive system that uses symbols and colors to reveal the inner truth of the chaotic unconscious. Based on Jungian psychology, it provides a visual picture of your psyche.
                </p>
                <ul style={{ marginTop: '20px', marginLeft: '20px', listStyleType: 'disc' }}>
                    <li>Access hidden blocks and conflicts.</li>
                    <li>Reveal potential solutions and new directions.</li>
                    <li> bypass defense mechanisms for deeper insight.</li>
                </ul>
            </section>

            <div style={{ textAlign: 'center', margin: '40px 0' }}>
                <Link href="/contact" className="btn btn-primary">Try Art Therapy</Link>
            </div>
        </div>
    );
}
