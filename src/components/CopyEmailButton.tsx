import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface Props {
  email: string;
  label?: string;
}

export default function CopyEmailButton({ email, label = 'Copy email' }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const input = document.createElement('input');
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button type="button" onClick={handleCopy} className="btn-secondary">
      {copied ? (
        <>
          <Check size={16} strokeWidth={1.5} className="text-[var(--positive)]" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy size={16} strokeWidth={1.5} className="text-[var(--text-muted)]" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
