export function StatsCard({ icon, label, value, color = "blue" }) {
  const colors = {
    blue: "var(--primary)",
    purple: "var(--accent)",
    green: "var(--success)",
    red: "var(--error)"
  };

  return (
    <div className="stats-card glass-card">
      <div className="card-icon" style={{ backgroundColor: `rgba(${color === 'blue' ? '59, 130, 246' : color === 'purple' ? '139, 92, 246' : '16, 185, 129'}, 0.1)`, color: colors[color] }}>
        {icon}
      </div>
      <div className="card-content">
        <p className="card-label">{label}</p>
        <p className="card-value">{value}</p>
      </div>
    </div>
  );
}

export function TokenStatus({ timeLeft, total = 60 }) {
  const percentage = (timeLeft / total) * 100;
  const isExpiring = timeLeft <= 10;

  return (
    <div className="token-status-widget glass-card">
      <div className="widget-header">
        <span className="widget-title">Trạng thái Token</span>
        <span className={`time-badge ${isExpiring ? 'danger' : ''}`}>
          {timeLeft}s
        </span>
      </div>
      <div className="progress-bar-bg">
        <div 
          className={`progress-bar-fill ${isExpiring ? 'danger' : ''}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <p className="widget-hint">
        {isExpiring ? "⚠️ Sắp hết hạn, click để refresh" : "✅ Token đang hoạt động"}
      </p>
    </div>
  );
}
