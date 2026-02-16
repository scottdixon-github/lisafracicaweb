import Link from "next/link";
import styles from "../page.module.css";

export default function Specialties() {
    return (
        <div className={styles.page}>
            <section className={`${styles.hero} section`}>
                <h1 className={styles.heroTitle}>Areas of Focus</h1>
            </section>

            <section className="section container">
                <h2 className={styles.sectionTitle} style={{ color: 'var(--color-sage-green)' }}>Anxiety</h2>
                <p>
                    Do you feel constantly on edge? Racing thoughts keeping you awake at night? Anxiety is often a sign that our nervous system is stuck in survival mode.
                </p>
                <p style={{ marginTop: '10px' }}>
                    Through Mind-Body techniques, we learn to regulate the nervous system, bringing calm and clarity back into your life. We work together to identify triggers and restructure thought patterns that fuel anxiety.
                </p>
            </section>

            <section className="section container" style={{ borderTop: '1px solid var(--color-border)' }}>
                <h2 className={styles.sectionTitle} style={{ color: 'var(--color-terracotta)' }}>Trauma / PTSD</h2>
                <p>
                    Trauma leaves an imprint on the body and mind. It can feel like the past is always present.
                </p>
                <p style={{ marginTop: '10px' }}>
                    Using art therapy and somatic approaches, we gently process traumatic memories without retraumatizing. We create a safe container for you to release stored pain and reclaim your sense of safety in the present moment.
                </p>
            </section>

            <section className="section container" style={{ borderTop: '1px solid var(--color-border)' }}>
                <h2 className={styles.sectionTitle} style={{ color: 'var(--color-slate-blue)' }}>Relationship Issues</h2>
                <p>
                    Whether you are navigating conflict, struggling with boundaries, or seeking deeper connection, relationships are often where our deepest wounds—and greatest growth—occur.
                </p>
                <p style={{ marginTop: '10px' }}>
                    We explore attachment styles and communication patterns to foster healthier, more fulfilling relationships.
                </p>
            </section>

            <div style={{ textAlign: 'center', margin: '40px 0' }}>
                <p style={{ marginBottom: '20px' }}>Ready to address these challenges?</p>
                <Link href="/contact" className="btn btn-primary">Book Consultation</Link>
            </div>
        </div>
    );
}
