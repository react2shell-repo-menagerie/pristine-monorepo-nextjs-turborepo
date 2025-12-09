export function Button({ children, ...props }) {
  return (
    <button
      style={{
        padding: '0.5rem 1rem',
        background: '#0070f3',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
      }}
      {...props}
    >
      {children}
    </button>
  )
}

export function Card({ children, title }) {
  return (
    <div style={{ border: '1px solid #eaeaea', borderRadius: '8px', padding: '1rem' }}>
      {title && <h3>{title}</h3>}
      {children}
    </div>
  )
}
