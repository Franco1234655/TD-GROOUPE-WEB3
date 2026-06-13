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
    const { firstName, lastName, email, password, confirmPassword } = await request.json();

    const cleanEmail = email ? email.trim().toLowerCase() : '';
    const cleanFirstName = firstName ? firstName.trim() : '';
    const cleanLastName = lastName ? lastName.trim() : '';
    const cleanPassword = password ? password.trim() : '';

    if (!cleanEmail || !cleanFirstName || !cleanLastName || !cleanPassword) {
      return NextResponse.json({ error: 'Tous les champs sont obligatoires' }, { status: 400 });
    }

    if (cleanPassword.length < 6) {
      return NextResponse.json({ error: 'Le mot de passe doit contenir au moins 6 caractères' }, { status: 400 });
    }

    if (cleanPassword !== (confirmPassword || '').trim()) {
      return NextResponse.json({ error: 'Les mots de passe ne correspondent pas' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return NextResponse.json({ error: 'Adresse email invalide' }, { status: 400 });
    }

    // Vérifier que l'email n'existe pas déjà
    let existing, result;
    try {
      existing = await pool.query('SELECT id FROM users WHERE email = $1', [cleanEmail]);
      if (existing.rows.length > 0) {
        return NextResponse.json({ error: 'Un compte existe déjà avec cet email' }, { status: 409 });
      }

      // Créer le compte avec le rôle admin
      result = await pool.query(
        `INSERT INTO users (first_name, last_name, email, password, role, created_at)
         VALUES ($1, $2, $3, $4, 'admin', NOW())
         RETURNING id, first_name as "firstName", last_name as "lastName", email, role, created_at as "createdAt"`,
        [cleanFirstName, cleanLastName, cleanEmail, cleanPassword]
      );
    } catch (dbError: any) {
      console.error('Erreur DB register:', dbError);
      if (dbError.code === '42P01') {
        return NextResponse.json({ error: "La table users n'existe pas dans la base de données" }, { status: 500 });
      }
      return NextResponse.json({
        error: 'Impossible de joindre la base de données. Vérifiez que PostgreSQL est démarré (sudo systemctl start postgresql) et que la base eventsync_db existe.'
      }, { status: 503 });
    }

    return NextResponse.json({ user: result.rows[0] }, { status: 201 });
  } catch (error: any) {
    console.error('Erreur inscription:', error);
    if (error.code === '42P01') {
      return NextResponse.json({ error: 'La table users n\'existe pas dans la base de données' }, { status: 500 });
    }
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}