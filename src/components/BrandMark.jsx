export default function BrandMark({ compact = false }) {
  return (
    <div className={`brand${compact ? ' brand-compact' : ''}`}>
      <img
        className="brand-icon"
        src="/voltuswave-logo.png"
        alt="VoltusWave"
      />
      <div className="brand-copy">
        <div className="brand-name">VOLTUSWAVE</div>
        {compact ? null : (
          <div className="brand-tagline">AI Development Platform</div>
        )}
      </div>
    </div>
  )
}
