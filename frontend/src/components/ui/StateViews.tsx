import { AlertTriangle, Inbox } from 'lucide-react';

export function LoadingState({ label = 'Loading data...' }: { label?: string }) {
  return (
    <div className="state-box" role="status">
      <span className="spinner" aria-hidden />
      {label}
    </div>
  );
}

export function EmptyState({ label = 'No records found.' }: { label?: string }) {
  return (
    <div className="state-box empty">
      <Inbox size={22} aria-hidden />
      {label}
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong.' }: { message?: string }) {
  return (
    <div className="state-box error" role="alert">
      <AlertTriangle size={20} aria-hidden />
      {message}
    </div>
  );
}
