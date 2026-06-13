'use client';
import { useEffect, useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface ChartData { name: string; count: number; }
interface Session { id: number; title: string; startTime: string; endTime: string; live: boolean; roomName?: string; eventTitle?: string; }
interface RecentActivity { id: string; type: 'user' | 'event' | 'room' | 'session'; label: string; time: string; action: string; }

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 60) return `il y a ${m}min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `il y a ${h}h`;
  return `il y a ${Math.floor(h / 24)}j`;
}

export default function StatsCharts() {
  const [eventsByMonth, setEventsByMonth] = useState<ChartData[]>([]);
  const [roomsData, setRoomsData] = useState<ChartData[]>([]);
  const [liveSessions, setLiveSessions] = useState<Session[]>([]);
  const [upcomingSessions, setUpcomingSessions] = useState<Session[]>([]);
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [sessionsByEvent, setSessionsByEvent] = useState<ChartData[]>([]);
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const [eventsRes, roomsRes, sessionsRes, usersRes] = await Promise.all([
        fetch('/api/events'), fetch('/api/rooms'), fetch('/api/sessions'), fetch('/api/users')
      ]);
      const events = await eventsRes.json().catch(() => []);
      const rooms = await roomsRes.json().catch(() => []);
      const sessions = await sessionsRes.json().catch(() => []);
      const users = await usersRes.json().catch(() => []);

      // Events by month
      const months: Record<string, number> = {};
      (Array.isArray(events) ? events : []).forEach((e: any) => {
        if (e.startDate) {
          const m = new Date(e.startDate).toLocaleString('fr-FR', { month: 'short' });
          months[m] = (months[m] || 0) + 1;
        }
      });
      setEventsByMonth(Object.entries(months).map(([name, count]) => ({ name, count })));

      // Rooms
      const arr = Array.isArray(rooms) ? rooms : [];
      const dispo = arr.filter((r: any) => r.disponible !== false).length;
      setRoomsData([{ name: 'Disponibles', count: dispo }, { name: 'Indisponibles', count: arr.length - dispo }]);

      // Sessions by event (top 5)
      const evMap: Record<string, number> = {};
      (Array.isArray(sessions) ? sessions : []).forEach((s: any) => {
        const key = s.eventTitle || 'Inconnu';
        evMap[key] = (evMap[key] || 0) + 1;
      });
      setSessionsByEvent(Object.entries(evMap).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, count]) => ({ name: name.length > 18 ? name.slice(0, 18) + '…' : name, count })));

      // Live & upcoming sessions
      const now = new Date();
      const sessArr = Array.isArray(sessions) ? sessions : [];
      const live = sessArr.filter((s: any) => s.live === true || (s.startTime && s.endTime && new Date(s.startTime) <= now && new Date(s.endTime) >= now));
      const upcoming = sessArr.filter((s: any) => s.startTime && new Date(s.startTime) > now).sort((a: any, b: any) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()).slice(0, 4);
      setLiveSessions(live.slice(0, 3));
      setUpcomingSessions(upcoming);

      // Recent activity (simulated from real data)
      const activities: RecentActivity[] = [];
      (Array.isArray(users) ? users : []).slice(0, 2).forEach((u: any) => {
        activities.push({ id: `u${u.id}`, type: 'user', label: `${u.firstName || ''} ${u.lastName || ''}`.trim() || u.email, time: u.createdAt || new Date().toISOString(), action: 'Nouvel utilisateur inscrit' });
      });
      (Array.isArray(events) ? events : []).slice(0, 2).forEach((e: any) => {
        activities.push({ id: `e${e.id}`, type: 'event', label: e.title || 'Événement', time: e.startDate || new Date().toISOString(), action: 'Événement créé' });
      });
      activities.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
      setRecentActivity(activities.slice(0, 6));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const COLORS = ['#10b981', '#ef4444', '#d4af37', '#3b82f6', '#8b5cf6'];
  const activityIcons: Record<string, string> = { user: '👤', event: '📅', room: '🏢', session: '🎤' };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '60px', gap: '12px' }}>
      <div style={{ width: 32, height: 32, border: '3px solid #e2e8f0', borderTopColor: '#d4af37', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <span style={{ color: '#64748b' }}>Chargement des données...</span>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>

      {/* Live sessions banner */}
      {liveSessions.length > 0 && (
        <div style={{ background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)', borderRadius: '16px', padding: '20px 24px', color: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#fca5a5', animation: 'ping 1s cubic-bezier(0,0,0.2,1) infinite', display: 'inline-block' }} />
            <style>{`@keyframes ping { 75%, 100% { transform: scale(2); opacity: 0; } }`}</style>
            <strong style={{ fontSize: '1rem' }}>Sessions en direct ({liveSessions.length})</strong>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {liveSessions.map(s => (
              <div key={s.id} style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '10px', padding: '10px 16px', backdropFilter: 'blur(4px)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{s.title}</div>
                {s.roomName && <div style={{ fontSize: '0.78rem', opacity: 0.85 }}>📍 {s.roomName}</div>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming sessions */}
      {upcomingSessions.length > 0 && (
        <div style={{ background: 'white', borderRadius: '16px', padding: '20px 24px', border: '1px solid rgba(212,175,55,0.2)', boxShadow: '0 4px 15px rgba(0,0,0,0.06)' }}>
          <h3 style={{ margin: '0 0 16px', color: '#1e293b', fontSize: '1rem' }}>🗓️ Prochaines sessions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {upcomingSessions.map(s => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '10px 14px', background: '#f8fafc', borderRadius: '10px', borderLeft: '3px solid #d4af37' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#1e293b' }}>{s.title}</div>
                  {s.roomName && <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{s.roomName}{s.eventTitle ? ` · ${s.eventTitle}` : ''}</div>}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#94a3b8', whiteSpace: 'nowrap' }}>
                  {s.startTime ? new Date(s.startTime).toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : ''}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '24px' }}>
        {eventsByMonth.length > 0 && (
          <div style={{ background: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.06)', border: '1px solid rgba(212,175,55,0.2)' }}>
            <h3 style={{ marginBottom: '20px', color: '#1e293b', fontSize: '1rem' }}>📅 Événements par mois</h3>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={eventsByMonth}>
                <defs>
                  <linearGradient id="gradGold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#d4af37" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="count" stroke="#d4af37" strokeWidth={2} fill="url(#gradGold)" name="Événements" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}

        {roomsData.length > 0 && (
          <div style={{ background: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.06)', border: '1px solid rgba(212,175,55,0.2)' }}>
            <h3 style={{ marginBottom: '20px', color: '#1e293b', fontSize: '1rem' }}>🏢 Disponibilité des salles</h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={roomsData} cx="50%" cy="50%" outerRadius={90} innerRadius={50} dataKey="count"
                  label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`}>
                  {roomsData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v, n) => [`${v} salle(s)`, n]} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {sessionsByEvent.length > 0 && (
          <div style={{ background: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.06)', border: '1px solid rgba(212,175,55,0.2)' }}>
            <h3 style={{ marginBottom: '20px', color: '#1e293b', fontSize: '1rem' }}>🎤 Sessions par événement</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={sessionsByEvent} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={120} />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" radius={[0, 6, 6, 0]} name="Sessions" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Recent activity */}
        {recentActivity.length > 0 && (
          <div style={{ background: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.06)', border: '1px solid rgba(212,175,55,0.2)' }}>
            <h3 style={{ marginBottom: '16px', color: '#1e293b', fontSize: '1rem' }}>⚡ Activité récente</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recentActivity.map(a => (
                <div key={a.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{ width: 34, height: 34, borderRadius: '10px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 }}>
                    {activityIcons[a.type]}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.83rem', fontWeight: 600, color: '#1e293b' }}>{a.action}</div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{a.label}</div>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8', whiteSpace: 'nowrap' }}>{timeAgo(a.time)}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
