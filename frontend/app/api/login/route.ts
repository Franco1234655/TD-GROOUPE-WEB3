import { NextResponse } from 'next/server';
import { Pool } from 'pg';

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'user1',
  password: '01234',
  database: 'eventsync_db',
});

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    const cleanEmail = email ? email.trim().toLowerCase() : '';
    const cleanPassword = password ? password.trim() : '';

    if (!cleanEmail || !cleanPassword) {
      return NextResponse.json({ error: 'Email et mot de passe requis' }, { status: 400 });
    }

    // Compte admin de secours (toujours actif, même si la BDD est vide)
    if (cleanEmail === 'admin@eventpass.com' && cleanPassword === 'admin123') {
      return NextResponse.json({
        user: {
          id: 1,
          firstName: 'Admin',
          lastName: 'EventPass',
          email: 'admin@eventpass.com',
          role: 'admin'
        }
      });
    }

    // Vérification en base de données pour tous les autres utilisateurs
    let result;
    try {
      result = await pool.query(
        `SELECT id, first_name as "firstName", last_name as "lastName", 
                email, role, created_at as "createdAt"
         FROM users 
         WHERE email = $1 AND password = $2`,
        [cleanEmail, cleanPassword]
      );
    } catch (dbError: any) {
      console.error('Erreur DB login:', dbError);
      return NextResponse.json({
        error: 'Impossible de joindre la base de données. Vérifiez que PostgreSQL est démarré (sudo systemctl start postgresql) et que la base eventsync_db existe.'
      }, { status: 503 });
    }

    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Identifiants incorrects' }, { status: 401 });
    }

    return NextResponse.json({ user: result.rows[0] });
  } catch (error) {
    console.error('Erreur login:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}