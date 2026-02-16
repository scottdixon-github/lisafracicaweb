import styles from "./Footer.module.css";
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.column}>
                    <h3 className={styles.heading}>Integrative Mind Body Therapy</h3>
                    <p className={styles.text}>
                        Lisa Fracica, MA, MFA, MS, LCPC, LPC, LCPAT, ATR-BC.<br />
                        Integrative Psychotherapy & Art Therapy.<br />
                        Online-only for Maryland and South Carolina.
                    </p>
                    <div className={styles.SEOList}>
                        <p>Art Therapy Charleston SC, Mind-Body Therapy Maryland, Jungian Counselor Online</p>
                    </div>
                </div>

                <div className={styles.column}>
                    <h3 className={styles.heading}>Services</h3>
                    <ul className={styles.links}>
                        <li className={styles.linkItem}><Link href="/art-therapy" className={styles.text}>Art Therapy & MARI</Link></li>
                        <li className={styles.linkItem}><Link href="/specialties" className={styles.text}>Anxiety</Link></li>
                        <li className={styles.linkItem}><Link href="/specialties" className={styles.text}>Trauma / PTSD</Link></li>
                        <li className={styles.linkItem}><Link href="/specialties" className={styles.text}>Relationship Issues</Link></li>
                    </ul>
                </div>

                <div className={styles.column}>
                    <h3 className={styles.heading}>Insurance</h3>
                    <p className={styles.text}>
                        In-network with:<br />
                        Aetna<br />
                        Blue Cross<br />
                        Cigna
                    </p>
                </div>

                <div className={styles.column}>
                    <h3 className={styles.heading}>Connect</h3>
                    <p className={styles.text}>
                        Ready to start your journey?<br />
                        <Link href="/contact" className="btn btn-primary" style={{ marginTop: '10px' }}>Schedule Consultation</Link>
                    </p>
                </div>
            </div>
        </footer>
    );
}
