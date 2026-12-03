import BrandMark from "./brand-mark";
import styles from "./signature-sheet.module.css";

type SignatureSheetProps = {
  title: string;
  signature: string;
};

/** Illustration of a contract being signed online. Decorative. */
export default function SignatureSheet({
  title,
  signature,
}: SignatureSheetProps) {
  return (
    <div className={styles.stack} aria-hidden="true">
      <div className={styles.sheet}>
        <div className={styles.head}>
          <span>{title}</span>
          <BrandMark size={40} />
        </div>
        <div className={styles.lines}>
          {[100, 94, 98, 62, 100, 90, 44].map((width, index) => (
            <i key={index} style={{ width: `${width}%` }} />
          ))}
        </div>
        <div className={styles.sign}>
          <svg viewBox="0 0 260 80" fill="none">
            <path
              pathLength={100}
              d="M10 58C22 30 34 8 42 12c9 5-14 38-20 50 8-18 26-32 33-24 6 8-10 24-20 20 14 4 30-4 38-18-8 10-10 20-3 20 8 0 14-12 18-20-4 10-4 18 3 18 9 0 12-18 22-18 8 0 4 16-5 16-8 0-6-14 4-14 10 0 16 2 24-4 14-12 22-30 18-32-7-2-20 46-12 50 7 3 16-16 24-16 7 0-2 16 8 16 16 0 34-12 66-14"
            />
          </svg>
          <span>{signature}</span>
        </div>
      </div>
    </div>
  );
}
