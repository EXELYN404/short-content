import React from 'react';

type RuangTeduhPreviewProps = {
  scrollY?: number;
  scale?: number;
  style?: React.CSSProperties;
};

const PAGE_W = 1000;
const PAGE_H = 1500;

export const RuangTeduhPreview: React.FC<RuangTeduhPreviewProps> = ({scrollY = 0, scale = 0.9, style}) => {
  return (
    <div style={{width: PAGE_W * scale, height: PAGE_H * scale, overflow: 'hidden', ...style}}>
      <div
        style={{
          width: PAGE_W,
          height: PAGE_H,
          transform: `translateY(${scrollY}px) scale(${scale})`,
          transformOrigin: 'top left',
          background: '#0b0908',
          color: '#f4ede6',
          fontFamily: 'Inter, system-ui, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(620px 460px at 78% 14%, rgba(224,161,90,0.16), transparent 65%), radial-gradient(700px 500px at 10% 74%, rgba(224,161,90,0.06), transparent 70%)',
          }}
        />

        <div style={{position: 'relative', padding: '0 52px'}}>
          <div
            style={{
              height: 92,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid rgba(255,255,255,0.09)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 12, fontWeight: 600, fontSize: 18}}>
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: 'linear-gradient(145deg,#f0bd7e,#b46d2f)',
                  boxShadow: '0 0 0 1px rgba(255,255,255,0.12) inset, 0 8px 20px rgba(224,161,90,0.2)',
                }}
              />
              Ruang Teduh
            </div>
            <div style={{display: 'flex', gap: 26, fontSize: 12, color: '#b9aea3', letterSpacing: 0.2}}>
              <span>Layanan</span>
              <span>Proses</span>
              <span>Cerita</span>
              <span>Kontak</span>
            </div>
            <div
              style={{
                fontSize: 11,
                padding: '10px 16px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.12)',
                color: '#f4ede6',
              }}
            >
              Konsultasi gratis
            </div>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: '1.06fr .94fr', gap: 44, padding: '70px 0 58px'}}>
            <div>
              <div style={{display: 'flex', alignItems: 'center', gap: 10, color: '#e0a15a', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 22}}>
                <span style={{width: 28, height: 1, background: '#e0a15a', opacity: 0.7}} />
                Interior studio · Jakarta
              </div>
              <div
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: 72,
                  lineHeight: 0.98,
                  letterSpacing: -2.6,
                  marginBottom: 24,
                }}
              >
                Rumah yang terasa <span style={{color: '#e0a15a', fontStyle: 'italic'}}>lebih tenang</span> setiap kali pulang.
              </div>
              <div style={{fontSize: 15, lineHeight: 1.75, color: '#b9aea3', maxWidth: 390, marginBottom: 28}}>
                Kami merancang ruang tinggal yang hangat, rapi, dan terasa personal — dari konsep hingga furnitur custom.
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <div style={{padding: '14px 20px', borderRadius: 999, background: '#e0a15a', color: '#1a120b', fontSize: 12, fontWeight: 700}}>
                  Mulai proyek Anda →
                </div>
                <div style={{padding: '14px 20px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.12)', fontSize: 12, color: '#f4ede6'}}>
                  Lihat portofolio
                </div>
              </div>
            </div>

            <div
              style={{
                position: 'relative',
                height: 420,
                borderRadius: 24,
                border: '1px solid rgba(255,255,255,0.1)',
                background: '#141110',
                overflow: 'hidden',
                boxShadow: '0 34px 80px rgba(0,0,0,0.48)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(circle at 74% 16%, rgba(224,161,90,0.3), transparent 46%), linear-gradient(160deg, rgba(255,255,255,0.06), transparent 44%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 24,
                  borderRadius: 16,
                  border: '1px solid rgba(255,255,255,0.08)',
                  background: 'linear-gradient(150deg,#2a211b,#151110 72%)',
                  overflow: 'hidden',
                }}
              >
                <div style={{position: 'absolute', left: '13%', top: '20%', width: 2, height: '30%', background: 'rgba(255,255,255,0.22)'}} />
                <div
                  style={{
                    position: 'absolute',
                    left: '10%',
                    top: '14%',
                    width: 48,
                    height: 20,
                    borderRadius: '50% 50% 4px 4px',
                    background: '#e0a15a',
                    boxShadow: '0 0 56px 16px rgba(224,161,90,0.32)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: '12%',
                    right: '12%',
                    bottom: '18%',
                    height: '40%',
                    borderRadius: '12px 12px 3px 3px',
                    border: '1px solid rgba(224,161,90,0.24)',
                    background: 'linear-gradient(180deg,rgba(224,161,90,0.18),rgba(224,161,90,0.03))',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: '18%',
                    right: '18%',
                    bottom: '20%',
                    height: '15%',
                    borderRadius: 7,
                    background: '#3a2c22',
                    boxShadow: '0 18px 34px rgba(0,0,0,0.42)',
                  }}
                />
              </div>
              <div style={{position: 'absolute', left: 24, right: 24, bottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <div style={{fontSize: 10, color: 'rgba(255,255,255,0.62)', letterSpacing: 1.2}}>APARTEMEN SENOPATI · 86 M²</div>
                <div style={{fontSize: 10, color: 'rgba(255,255,255,0.42)'}}>2026</div>
              </div>
            </div>
          </div>

          <div style={{borderTop: '1px solid rgba(255,255,255,0.09)', padding: '54px 0 46px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28}}>
              <div style={{fontFamily: 'Georgia, serif', fontSize: 42, lineHeight: 1.05, letterSpacing: -1.4}}>
                Satu tim, tiga cara<br />mewujudkan ruang.
              </div>
              <div style={{fontSize: 12, color: '#b9aea3', maxWidth: 260, lineHeight: 1.7}}>
                Mulai dari yang paling ringan sampai renovasi menyeluruh. Satu standar detail.
              </div>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14}}>
              {[
                ['01', 'Desain & konsep', 'Layout, moodboard, material, dan render 3D sebelum satu paku dipasang.'],
                ['02', 'Furnitur custom', 'Kabinet, meja, dan penyimpanan yang presisi untuk ukuran ruang Anda.'],
                ['03', 'Renovasi terkelola', 'Satu project lead, jadwal jelas, dan laporan progres mingguan.'],
              ].map(([num, title, body]) => (
                <div
                  key={num}
                  style={{
                    padding: 22,
                    borderRadius: 16,
                    border: '1px solid rgba(255,255,255,0.09)',
                    background: 'linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.012))',
                  }}
                >
                  <div style={{fontFamily: 'Georgia, serif', fontSize: 12, color: '#e0a15a', marginBottom: 28}}>{num}</div>
                  <div style={{fontSize: 15, fontWeight: 600, marginBottom: 8}}>{title}</div>
                  <div style={{fontSize: 11.5, lineHeight: 1.7, color: '#b9aea3'}}>{body}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{borderTop: '1px solid rgba(255,255,255,0.09)', padding: '46px 0 40px', display: 'grid', gridTemplateColumns: '.9fr 1.1fr', gap: 44, alignItems: 'center'}}>
            <div style={{fontFamily: 'Georgia, serif', fontSize: 34, lineHeight: 1.24, letterSpacing: -1}}>
              “Saya tidak menyangka rumah <span style={{color: '#e0a15a', fontStyle: 'italic'}}>sesederhana ini</span> bisa terasa begitu lapang.”
            </div>
            <div style={{border: '1px solid rgba(255,255,255,0.09)', borderRadius: 18, padding: 24, background: 'rgba(20,17,16,0.9)'}}>
              {[
                ['Proyek selesai', '128 ruang'],
                ['Rata-rata durasi', '9–14 minggu'],
                ['Kepuasan klien', '4,9 / 5'],
                ['Garansi pengerjaan', '2 tahun'],
              ].map(([k, v]) => (
                <div key={k} style={{display: 'flex', justifyContent: 'space-between', padding: '11px 0', borderBottom: '1px solid rgba(255,255,255,0.07)', fontSize: 11.5, color: '#b9aea3'}}>
                  <span>{k}</span>
                  <span style={{color: '#f4ede6', fontWeight: 500}}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{borderTop: '1px solid rgba(255,255,255,0.09)', padding: '50px 0 46px', textAlign: 'center'}}>
            <div style={{fontSize: 10, letterSpacing: 3, color: '#e0a15a', textTransform: 'uppercase', marginBottom: 14}}>
              Terbatas 6 proyek per bulan
            </div>
            <div style={{fontFamily: 'Georgia, serif', fontSize: 44, letterSpacing: -1.4, marginBottom: 12}}>Mulai dari satu percakapan.</div>
            <div style={{fontSize: 12, color: '#b9aea3', marginBottom: 24}}>Ceritakan ruang Anda. Kami balas dalam 1×24 jam.</div>
            <div style={{display: 'inline-block', padding: '14px 22px', borderRadius: 999, background: '#e0a15a', color: '#1a120b', fontSize: 12, fontWeight: 700}}>
              Jadwalkan konsultasi →
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
