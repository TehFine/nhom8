import { useSession, signOut } from "next-auth/react";
import { useState, useEffect } from "react";
import Head from "next/head";
import { useRouter } from "next/router";

export default function Home() {
  const { data: session, status, update } = useSession();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (session?.user) {
      const interval = setInterval(() => {
        const expires = session.user.accessTokenExpires || (Date.now() + 60000);
        const seconds = Math.max(0, Math.floor((expires - Date.now()) / 1000));
        setTimeLeft(seconds);
        
        if (seconds === 0 && status === "authenticated") {
          console.log("🔄 Token hết hạn, đang refresh...");
          update(); 
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [session, update, status]);

  const fetchClassList = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const now = new Date();
    const expiresAt = new Date(session?.user?.accessTokenExpires || Date.now());

    setResult({
      classes: [
        { id: 1, name: "Lớp A1", students: 30 },
        { id: 2, name: "Lớp A2", students: 28 },
        { id: 3, name: "Lớp A3", students: 32 },
      ],
      accessToken: session?.accessToken?.substring(0, 20) + "...",
      expiresAt: expiresAt.toLocaleTimeString('vi-VN'),
      timestamp: now.toLocaleTimeString('vi-VN')
    });
    setLoading(false);
  };

  if (status === "loading") return <div className="dashboard-root">Đang tải...</div>;
  if (!session || !session.user) return null;

  const isAdvisor = session?.user?.role === "ROLE_ADVISOR";

  if (!isAdvisor) {
    return (
      <div className="dashboard-root">
        <div className="simple-container">
          <div className="simple-card" style={{ textAlign: 'center', border: '1px solid #ef4444' }}>
            <h1 style={{ color: '#ef4444', marginBottom: '16px' }}>🚫 Truy cập bị từ chối</h1>
            <p>Tài khoản student không có quyền vào trang này.</p>
            <button onClick={() => signOut({ callbackUrl: '/login' })} className="simple-btn btn-red" style={{ marginTop: '20px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <span>🚪</span>
              <span>Đăng xuất</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-root">
      <Head>
        <title>Dashboard Cố Vấn | NextAuth Exercise</title>
      </Head>

      <div className="simple-container">
        {/* Thông tin Dashboard */}
        <div className="simple-card">
          <div className="info-item">
            <span className="info-label">📊 Dashboard Cố Vấn</span>
          </div>
          <div className="info-item">
            <span className="info-label">👤 Người dùng:</span>
            <span className="info-value">{session?.user?.username || "advisor"}</span>
          </div>
          <div className="info-item">
            <span className="info-label">🔑 Role:</span>
            <span className="info-value" style={{ color: '#f59e0b' }}>{session?.user?.role}</span>
          </div>
          <div className="info-item">
            <span className="info-label">⏱️ Access Token hết hạn sau:</span>
            <span className={`info-value ${timeLeft <= 10 ? 'countdown-red' : ''}`}>{timeLeft}s</span>
          </div>
          <div className="info-item">
            <span className="info-label">🎫 Token hiện tại:</span>
            <span className="token-value">{session?.accessToken?.substring(0, 20)}...</span>
          </div>
        </div>

        {/* Hướng dẫn Demo */}
        <div className="simple-card">
          <h3 className="guide-title">Kiểm Tra Token Refresh</h3>
          <ul className="guide-list">
            <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>Hướng dẫn demo:</p>
            <li>1. ✅ Bấm "Lấy danh sách lớp" (Token còn hạn)</li>
            <li>2. Đợi 60+ giây hoặc chờ "Access Token hết hạn sau: 0s"</li>
            <li>3. 🔄 Bấm lại "Lấy danh sách lớp" (NextAuth sẽ tự động refresh token)</li>
            <li>4. Kiểm tra console để xem log "Token hết hạn, đang refresh..."</li>
          </ul>
        </div>

        {/* Nút bấm */}
        <div className="btn-group">
          <button onClick={fetchClassList} className="simple-btn btn-blue" disabled={loading}>
            {loading ? "Đang tải..." : (
              <>
                <span className="btn-icon">📔</span>
                <span>Lấy danh sách lớp</span>
              </>
            )}
          </button>
          <button onClick={() => signOut({ callbackUrl: '/login' })} className="simple-btn btn-red">
            <span className="btn-icon">🚪</span>
            <span>Đăng Xuất</span>
          </button>
        </div>

        {/* Kết quả */}
        {result && (
          <div className="result-card">
            <div className="result-header" style={{ color: '#059669', fontWeight: 700, marginBottom: '12px' }}>
              <span>🥦 Kết Quả:</span>
            </div>
            <div className="json-block">
              {JSON.stringify(result, null, 2)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
