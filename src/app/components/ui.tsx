import { h } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { avatarGradient, initials, type Person } from '../../lib/db';

export function Avatar({ person, size = 48 }: { person: Person; size?: number }) {
  const [url, setUrl] = useState<string | undefined>();
  useEffect(() => {
    if (!person.photo) return;
    const u = URL.createObjectURL(person.photo);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [person.photo]);
  if (url) {
    return (
      <span class="avatar" style={{ width: size, height: size }} aria-hidden="true">
        <img src={url} alt="" />
      </span>
    );
  }
  return (
    <span class="avatar" style={{ width: size, height: size, background: avatarGradient(person.name) }} aria-hidden="true">
      {initials(person.name)}
    </span>
  );
}

export function Toast({ message }: { message: string }) {
  return (
    <div class="toast glass glass-3" role="status" aria-live="polite">
      {message}
    </div>
  );
}

export function Dialog({ title, children, onClose }: { title: string; children: h.JSX.Element | h.JSX.Element[]; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div class="dialog-backdrop" onClick={onClose}>
      <div class="dialog glass glass-3" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <h2 style={{ marginBottom: 12 }}>{title}</h2>
        {children}
        <div style={{ marginTop: 16, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button class="btn btn-secondary btn-sm" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      class="switch"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
    />
  );
}

export function EmptyState({ image, title, body, action }: { image: string; title: string; body: string; action?: h.JSX.Element }) {
  return (
    <div class="empty-state glass glass-1">
      <img src={image} alt="" width="160" height="160" loading="lazy" />
      <h2>{title}</h2>
      <p style={{ margin: '8px auto' }}>{body}</p>
      {action}
    </div>
  );
}
