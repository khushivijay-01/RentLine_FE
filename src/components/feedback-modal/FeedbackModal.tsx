import { Children, FC, ReactNode } from 'react';

type FeedbackModalProps = {
  title: string;
  message: string;
  tone?: 'success' | 'error' | 'confirm';
  onClose: () => void;
  content?: ReactNode;
  wide?: boolean;
  children?: ReactNode;
};

const FeedbackModal: FC<FeedbackModalProps> = ({ title, message, tone = 'success', onClose, content, wide = false, children }) => {
  const actions = Children.toArray(children);

  return (
    <div className="feedback-backdrop">
      <section className={`feedback-dialog feedback-${tone}${wide ? ' feedback-dialog-wide' : ''}`} role="dialog" aria-modal="true" aria-labelledby="feedback-title">
        <button type="button" className="feedback-close" aria-label="Close dialog" onClick={onClose}>×</button>
        <h2 id="feedback-title">{title}</h2>
        <p>{message}</p>
        {content}
        <div className="feedback-actions">
          {actions.length > 0 ? actions : <button type="button" onClick={onClose}>Close</button>}
        </div>
      </section>
    </div>
  );
};

export default FeedbackModal;
