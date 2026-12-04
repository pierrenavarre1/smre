'use client';

import { useEffect, useState } from 'react';

type Visitor = {
  id: string; firstSeen: string; lastSeen: string; page: string;
  city: string; region: string; country: string;
  latitude: number | null; longitude: number | null;
};
type Recent = { page: string; at: string; city: string; region: string; country: string };
type Payload = { activeCount: number; active: Visitor[]; recent: Recent[]; activeWindowMinutes: number; error?: string };

const navy = '#11183f';
const muted = '#687083';
const line = '#dedfe4';
const tileZoom = 1;

function position(lat: number, lon: number) {
  const clamped = Math.max(-85.0511, Math.min(85.0511, lat));
  const rad = clamped * Math.PI / 180;
  return {
    left: ((lon + 180) / 360) * 100,
    top: ((1 - Math.asinh(Math.tan(rad)) / Math.PI) / 2) * 100,
  };
}
function where(v: Pick<Visitor, 'city' | 'region' | 'country'>) {
  return [v.city, v.region, v.country].filter(Boolean).join(', ') || 'Location unavailable';
}
function ago(value: string) {
  const mins = Math.max(0, Math.floor((Date.now() - Date.parse(value)) / 60000));
  return mins < 1 ? 'Just now' : mins === 1 ? '1 minute ago' : mins + ' minutes ago';
}
const tileStyle: React.CSSProperties = { width: '100%', height: '100%', display: 'block', objectFit: 'cover' };

export function LiveVisitorMap() {
  const [data, setData] = useState<Payload | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let stopped = false;
    let busy = false;
    const load = async () => {
      if (busy) return;
      busy = true;
      try {
        const response = await fetch('/api/admin/live-activity', { cache: 'no-store' });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Unable to load live visitor activity.');
        if (!stopped) { setData(result); setError(''); }
      } catch (e) {
        if (!stopped) setError(e instanceof Error ? e.message : 'Unable to load visitor activity.');
      } finally {
        busy = false;
        if (!stopped) setLoading(false);
      }
    };
    void load();
    const timer = window.setInterval(load, 20_000);
    return () => { stopped = true; window.clearInterval(timer); };
  }, []);

  const visitors = data?.active || [];
  const mapped = visitors.filter(v => typeof v.latitude === 'number' && typeof v.longitude === 'number');
  const tiles = [0, 1, 2, 3];
  const section: React.CSSProperties = { margin: '24px 0 30px', color: '#151b3f' };
  const panel: React.CSSProperties = { border: '1px solid ' + line, background: '#fff', minWidth: 0 };
  const heading: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 14, marginBottom: 14 };
  const h2: React.CSSProperties = { margin: 0, fontFamily: 'Georgia,serif', fontSize: 27, fontWeight: 400 };
  const metric: React.CSSProperties = { ...panel, padding: '14px 17px', display: 'flex', flexDirection: 'column', gap: 4 };
  const label: React.CSSProperties = { color: muted, fontSize: 11 };
  const value: React.CSSProperties = { color: navy, fontFamily: 'Georgia,serif', fontSize: 30, lineHeight: 1.1 };
  const small: React.CSSProperties = { color: muted, fontSize: 10 };
  const grid: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 12, marginBottom: 14 };
  const columns: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'minmax(0,1.5fr) minmax(260px,.85fr)', gap: 14, alignItems: 'stretch' };

  return <section aria-label="Live visitor tracking" style={section}>
    <div style={heading}>
      <div><p style={{ margin: '0 0 6px', color: navy, fontSize: 10, fontWeight: 700, letterSpacing: '.16em' }}>LIVE WEBSITE ACTIVITY</p><h2 style={h2}>Visitor tracking map</h2></div>
      <span style={small}>{loading ? 'Connecting…' : 'Updates every 20 seconds'}</span>
    </div>
    {error && <p role="alert" style={{ padding: 10, border: '1px solid #d9aaaa', color: '#842525', fontSize: 12 }}>{error}</p>}
    <div style={grid}>
      <div style={metric}><span style={label}>Active visitors</span><strong style={value}>{data ? data.activeCount : '—'}</strong><span style={small}>Activity within the last 5 minutes</span></div>
      <div style={metric}><span style={label}>Mapped visitors</span><strong style={value}>{data ? mapped.length : '—'}</strong><span style={small}>Approximate network coordinates</span></div>
      <div style={metric}><span style={label}>Recent page views</span><strong style={value}>{data ? data.recent.length : '—'}</strong><span style={small}>Recorded in the last hour</span></div>
    </div>
    <div style={columns}>
      <div style={panel}>
        <div style={{ position: 'relative', width: '100%', aspectRatio: '2 / 1', overflow: 'hidden', background: '#e8edf0' }}>
          <div style={{ position: 'absolute', height: '100%', aspectRatio: '1 / 1', left: '50%', top: 0, transform: 'translateX(-50%)', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gridTemplateRows: 'repeat(2,1fr)' }}>
              {tiles.map(i => <img key={i} src={`https://tile.openstreetmap.org/${tileZoom}/${i % 2}/${Math.floor(i / 2)}.png`} alt="" style={tileStyle} loading="lazy" />)}
            </div>
            {mapped.map((v, i) => {
              const p = position(v.latitude as number, v.longitude as number);
              return <div key={v.id} title={where(v) + ' · ' + v.page} style={{ position: 'absolute', left: p.left + '%', top: p.top + '%', transform: 'translate(-50%,-50%)', width: 24, height: 24, borderRadius: '50%', border: '2px solid white', background: navy, color: 'white', boxShadow: '0 2px 8px #0005', display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 700 }}>{i + 1}</div>;
            })}
            {!mapped.length && <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', background: '#fffffff0', border: '1px solid ' + line, padding: '9px 12px', color: muted, fontSize: 11, textAlign: 'center', width: 'max-content', maxWidth: '90%' }}>{loading ? 'Loading visitor locations…' : 'No active visitors with coordinates'}</div>}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '8px 11px', color: muted, fontSize: 9, flexWrap: 'wrap' }}>
          <span>Approximate IP-based location, not GPS</span><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>© OpenStreetMap contributors</a>
        </div>
      </div>
      <div style={{ ...panel, padding: 16, maxHeight: 470, overflow: 'auto' }}>
        <h3 style={{ margin: '0 0 8px', fontFamily: 'Georgia,serif', fontSize: 22, fontWeight: 400 }}>Currently viewing</h3>
        {visitors.length ? visitors.map((v, i) => <div key={v.id} style={{ padding: '12px 0', borderBottom: '1px solid #e8e9ed' }}>
          <div style={{ display: 'flex', gap: 7, alignItems: 'center' }}><span style={{ width: 20, height: 20, flex: '0 0 20px', display: 'grid', placeItems: 'center', background: navy, color: '#fff', fontSize: 9 }}>{i + 1}</span><strong style={{ fontSize: 11 }}>{where(v)}</strong></div>
          <p style={{ margin: '7px 0 4px', color: muted, fontSize: 11, overflowWrap: 'anywhere' }}>{v.page}</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, color: muted, fontSize: 9 }}>
            <span>{v.latitude !== null && v.longitude !== null ? v.latitude.toFixed(2) + ', ' + v.longitude.toFixed(2) : 'Coordinates unavailable'}</span><span>{ago(v.lastSeen)}</span>
          </div>
        </div>) : <p style={small}>{loading ? 'Waiting for activity…' : 'No visitors active in the last 5 minutes.'}</p>}
      </div>
    </div>
    <div style={{ ...panel, padding: 16, marginTop: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center', marginBottom: 8 }}><h3 style={{ margin: 0, fontFamily: 'Georgia,serif', fontSize: 22, fontWeight: 400 }}>Recent visitor activity</h3><span style={small}>Last hour</span></div>
      {data?.recent?.length ? data.recent.slice(0, 15).map((r, i) => <div key={r.at + r.page + i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '10px 0', borderTop: '1px solid #e8e9ed' }}>
        <span style={{ width: 7, height: 7, flex: '0 0 7px', borderRadius: '50%', background: '#287a51', marginTop: 5 }} />
        <div style={{ flex: 1, minWidth: 0 }}><strong style={{ fontSize: 11 }}>{where(r)}</strong><p style={{ margin: '3px 0 0', color: muted, fontSize: 10, overflowWrap: 'anywhere' }}>Viewed {r.page}</p></div><time style={{ color: muted, fontSize: 9, whiteSpace: 'nowrap' }}>{ago(r.at)}</time>
      </div>) : <p style={small}>No recent page activity recorded.</p>}
    </div>
    <p style={{ margin: '10px 0 0', color: muted, fontSize: 9, lineHeight: 1.5 }}>Locations are estimated from public IP network data and rounded to two decimal places. VPNs, mobile networks and internet providers may produce inaccurate locations. Visitors are considered active for five minutes after their most recent page request. No browser GPS permission is requested and raw IP addresses are not stored.</p>
  </section>;
}
