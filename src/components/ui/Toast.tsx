import { CheckCircle2 } from 'lucide-react';
import styles from './Toast.module.css';

interface ToastProps {
  message: string | null;
}

/** Bottom-centered confirmation toast, shown after copy actions. */
export function Toast({ message }: ToastProps) {
  return (
    <div
      className={[styles.toast, message ? styles.visible : ''].filter(Boolean).join(' ')}
      role="status"
      aria-live="polite"
    >
      {message ? (
        <>
          <CheckCircle2 size={17} />
          {message}
        </>
      ) : null}
    </div>
  );
}
