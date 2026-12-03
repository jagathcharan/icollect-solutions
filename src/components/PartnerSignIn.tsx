import { useState, type FormEvent } from 'react';
import { BrandMark } from './BrandMark';

export interface PartnerSession {
  name: string;
  email: string;
  signedInAt: string;
}

interface PartnerSignInProps {
  onSignedIn: (session: PartnerSession) => void;
  onCancel: () => void;
}

const SESSION_KEY = 'icollect-partner-session';

export function loadPartnerSession(): PartnerSession | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PartnerSession;
    if (!parsed?.email || !parsed?.name) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearPartnerSession(): void {
  sessionStorage.removeItem(SESSION_KEY);
}

export function PartnerSignIn({ onSignedIn, onCancel }: PartnerSignInProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail);

    if (trimmedName.length < 2) {
      setError('Enter your full name.');
      return;
    }
    if (!emailOk) {
      setError('Enter a valid institutional email.');
      return;
    }

    const session: PartnerSession = {
      name: trimmedName,
      email: trimmedEmail,
      signedInAt: new Date().toISOString(),
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    onSignedIn(session);
  };

  return (
    <section className="w-full py-space-2xl bg-surface min-h-[calc(100vh-14rem)] flex items-center">
      <div className="max-w-md mx-auto w-full px-margin-mobile">
        <div className="bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant/30 p-space-xl space-y-space-lg">
          <div className="text-center space-y-space-sm">
            <div className="flex justify-center">
              <BrandMark className="h-16 w-auto" />
            </div>
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface">
              Partner Sign-In
            </h1>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Secure single sign-on for institutional partners to open the portfolio portal.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-space-md" noValidate>
            <div>
              <label htmlFor="partner-name" className="block font-label-md text-label-md text-on-surface mb-1">
                Full Name
              </label>
              <input
                id="partner-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                className="w-full h-11 px-3 rounded-lg border border-outline-variant/60 bg-surface-container-lowest text-on-surface outline-none focus:border-secondary"
                placeholder="Your name"
                autoComplete="name"
              />
            </div>
            <div>
              <label htmlFor="partner-email" className="block font-label-md text-label-md text-on-surface mb-1">
                Institutional Email
              </label>
              <input
                id="partner-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                className="w-full h-11 px-3 rounded-lg border border-outline-variant/60 bg-surface-container-lowest text-on-surface outline-none focus:border-secondary"
                placeholder="you@bank.com"
                autoComplete="email"
              />
            </div>
            {error && (
              <p className="font-body-sm text-error" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="w-full h-11 rounded-lg bg-primary text-on-primary font-title-md text-sm font-semibold hover:bg-inverse-surface transition-colors cursor-pointer"
            >
              Sign In to Portal
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="w-full h-11 rounded-lg border border-outline-variant/60 text-on-surface font-title-md text-sm font-semibold hover:bg-surface-container-low transition-colors cursor-pointer"
            >
              Back to Website
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
