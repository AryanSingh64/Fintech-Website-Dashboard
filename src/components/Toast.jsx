import { useState, useEffect } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

export default function Toast({ message, type = 'success', onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 3000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className={`toast ${type}`}>
      {type === 'success' ? <CheckCircle /> : <XCircle />}
      {message}
    </div>
  );
}
