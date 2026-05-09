import { motion } from 'framer-motion';
import { LogOut, LayoutDashboard, Users, BookOpen, Settings, Bell, Search } from 'lucide-react';
import { signOut } from 'next-auth/react';

export default function Layout({ children, user }) {
  return (
    <div className="layout-root">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">🎓</div>
          <span className="brand-name">EduPortal</span>
        </div>

        <nav className="sidebar-nav">
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
          <NavItem icon={<Users size={20} />} label="Lớp học" />
          <NavItem icon={<BookOpen size={20} />} label="Tài liệu" />
          <NavItem icon={<Settings size={20} />} label="Cài đặt" />
        </nav>

        <div className="sidebar-footer">
          <button onClick={() => signOut({ callbackUrl: '/login' })} className="logout-button">
            <LogOut size={18} />
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-wrapper">
        <header className="top-nav">
          <div className="search-bar">
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Tìm kiếm..." />
          </div>
          <div className="top-nav-actions">
            <button className="icon-btn"><Bell size={20} /></button>
            <div className="user-profile">
              <div className="user-info">
                <p className="user-name">{user?.name}</p>
                <p className="user-role">{user?.role}</p>
              </div>
              <div className="user-avatar">
                {user?.name?.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        <main className="content-area">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {children}
          </motion.div>
        </main>
      </div>

    </div>
  );
}

function NavItem({ icon, label, active = false }) {
  return (
    <div className={`nav-item ${active ? 'active' : ''}`}>
      <span className="nav-icon">{icon}</span>
      <span className="nav-label">{label}</span>
    </div>
  );
}
