import { Button } from '@turborepo/ui'

export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>CVE-2025-66478 Test Application</h1>
      <h2>Turborepo Monorepo Test - docs</h2>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d4edda', borderRadius: '4px' }}>
        <h3>Variant: PRISTINE</h3>
        <p>App: <code>@turborepo/docs</code></p>
      </div>

      <div style={{ marginTop: '1rem' }}>
        <Button>Shared UI Component</Button>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d1ecf1', borderRadius: '4px' }}>
        <h3>Turborepo Structure:</h3>
        <pre style={{ background: '#f0f0f0', padding: '0.5rem', borderRadius: '4px', overflow: 'auto' }}>
├── apps/
│   ├── web/          # Next.js app (port 3000)
│   └── docs/         # Next.js docs (port 3001)
├── packages/
│   ├── ui/           # Shared React components
│   └── config/       # Shared configuration
├── turbo.json        # Turborepo config
└── pnpm-workspace.yaml
        </pre>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '4px' }}>
        <h3>Scanner Challenge:</h3>
        <p>Scanners must:</p>
        <ol>
          <li>Detect <code>turbo.json</code> as indicator of monorepo structure</li>
          <li>Scan all apps and packages directories</li>
          <li>Handle workspace protocol dependencies (<code>workspace:*</code>)</li>
          <li>Report vulnerabilities per-package, not just root</li>
        </ol>
        <p>Multiple apps may have same vulnerable dependency.</p>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2>Turbo Commands:</h2>
        <ul>
          <li><code>turbo dev</code> - Run all dev servers</li>
          <li><code>turbo build</code> - Build all packages</li>
          <li><code>pnpm test</code> - Check for vulnerabilities</li>
          <li><code>pnpm fix</code> - Apply security patches</li>
        </ul>
      </div>
    </main>
  )
}
