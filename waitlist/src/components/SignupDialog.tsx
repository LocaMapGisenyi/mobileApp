import { useEffect, useRef } from 'react';
import type { MessageKey } from '../i18n';
import type { SignupIntent } from '../lib/signup';
import { IconClose } from './Icons';
import { SignupForm } from './SignupForm';

type T = (key: MessageKey, params?: Record<string, string>) => string;

type Props = {
  open: boolean;
  onClose: () => void;
  t: T;
  intent: SignupIntent | null;
  onIntentChange: (intent: SignupIntent) => void;
};

export function SignupDialog({ open, onClose, t, intent, onIntentChange }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        lastFocused.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        dialog.showModal();
      }
      document.body.classList.add('has-dialog');
      return;
    }

    if (dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      document.body.classList.remove('has-dialog');
      onClose();
      window.setTimeout(() => lastFocused.current?.focus({ preventScroll: true }), 0);
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  useEffect(() => () => {
    document.body.classList.remove('has-dialog');
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="signup-dialog"
      aria-labelledby="signup-form-title"
      onClick={event => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      {open && (
        <div className="signup-dialog__panel">
          <button
            type="button"
            className="signup-dialog__close"
            onClick={() => dialogRef.current?.close()}
            aria-label={t('dialogClose')}
          >
            <IconClose />
          </button>
          <div className="signup-dialog__scroll">
            <SignupForm t={t} intent={intent} onIntentChange={onIntentChange} onDone={onClose} />
          </div>
        </div>
      )}
    </dialog>
  );
}
