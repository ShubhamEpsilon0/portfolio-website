'use client';
import styles from './ResumeViewer.module.css';

export default function ResumeViewer({ isModal = false }: { isModal?: boolean }) {
  return (
    <div className={`${styles.viewerContainer} ${isModal ? styles.modalMode : styles.pageMode}`}>
      
      {/* We use an iframe to display the PDF natively. Toolbars enabled or disabled depending on browser. */}
      {/* Alternatively <embed /> or <object /> works well for resumes */}
      <object 
        data="/resume.pdf#view=FitH" 
        type="application/pdf"
        className={styles.pdfFrame} 
        aria-label="Resume PDF viewer"
      >
        <div className={styles.fallback}>
          <p>It appears your browser doesn't support embedded PDFs.</p>
          <a href="/resume.pdf" download="Shubham_Nigam_Resume.pdf" className={styles.downloadFallback}>
            Download the PDF here
          </a>
        </div>
      </object>
    </div>
  );
}
