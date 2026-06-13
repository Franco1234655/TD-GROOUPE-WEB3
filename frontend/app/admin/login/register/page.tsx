'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import '../login/login.css';

export default function AdminRegisterPage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, email, password, confirmPassword }),
      });
      const data = await response.json();

      if (response.ok && data.user) {
        setSuccess('Compte créé avec succès ! Redirection vers la connexion...');
        setTimeout(() => router.push('/admin/login'), 1800);
      } else {
        setError(data.error || 'Erreur lors de la création du compte.');
      }
    } catch (err) {
      console.error('Erreur:', err);
      setError('Erreur de connexion au serveur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-header">
          <div className="admin-login-icon">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="19" y1="8" x2="19" y2="14" />
              <line x1="22" y1="11" x2="16" y2="11" />
            </svg>
          </div>
          <h1 className="admin-login-title">Créer un compte</h1>
          <p className="admin-login-subtitle">Inscription gestionnaire</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <div className="admin-login-input-group" style={{ flex: 1 }}>
              <label className="admin-login-label">Prénom</label>
              <div className="admin-login-input-wrapper">
                <svg className="admin-login-icon-input" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="admin-login-input" required />
              </div>
            </div>
            <div className="admin-login-input-group" style={{ flex: 1 }}>
              <label className="admin-login-label">Nom</label>
              <div className="admin-login-input-wrapper">
                <svg className="admin-login-icon-input" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className="admin-login-input" required />
              </div>
            </div>
          </div>

          <div className="admin-login-input-group">
            <label className="admin-login-label">Email</label>
            <div className="admin-login-input-wrapper">
              <svg className="admin-login-icon-input" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 7L2 7" />
              </svg>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="admin-login-input" required />
            </div>
          </div>

          <div className="admin-login-input-group">
            <label className="admin-login-label">Mot de passe</label>
            <div className="admin-login-input-wrapper">
              <svg className="admin-login-icon-input" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="admin-login-input" required minLength={6} />
            </div>
          </div>

          <div className="admin-login-input-group">
            <label className="admin-login-label">Confirmer le mot de passe</label>
            <div className="admin-login-input-wrapper">
              <svg className="admin-login-icon-input" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="admin-login-input" required minLength={6} />
            </div>
          </div>

          {error && (
            <div className="admin-login-error">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          {success && (
            <div className="admin-login-error" style={{ background: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              {success}
            </div>
          )}

          <button type="submit" disabled={loading} className="admin-login-button">
            {loading ? (
              <>
                <svg className="admin-spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a10 10 0 1 0 10 10" />
                </svg>
                Création...
              </>
            ) : (
              'Créer mon compte'
            )}
          </button>
        </form>

        <div className="admin-login-footer">
          <Link href="/admin/login">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
            Déjà un compte ? Se connecter
          </Link>
        </div>
      </div>
    </div>
  );
}