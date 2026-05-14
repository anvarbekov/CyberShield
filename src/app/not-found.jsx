export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#030305',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      fontFamily: 'sans-serif',
      gap: '16px',
    }}>
      <p style={{ fontSize: '120px', fontWeight: 900, color: '#00d4cc', lineHeight: 1, margin: 0 }}>404</p>
      <h1 style={{ color: '#fff', fontSize: '24px', margin: 0 }}>Sahifa Topilmadi</h1>
      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>Bu manzil mavjud emas.</p>
      <a href="/" style={{
        marginTop: '8px',
        padding: '10px 24px',
        background: '#00d4cc',
        color: '#000',
        fontWeight: 700,
        borderRadius: '10px',
        textDecoration: 'none',
        fontSize: '14px',
      }}>← Bosh Sahifa</a>
    </div>
  );
}
