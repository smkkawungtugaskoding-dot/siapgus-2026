import React from 'react';
import { AppDatabase, SchoolProfile, UserAccount } from '../types';
import {
  Menu,
  LogOut,
  Database,
  RefreshCw,
  CheckCircle2,
  Download
} from 'lucide-react';

interface NavbarProps {
  onToggleSidebar: () => void;
  currentUser: UserAccount;
  profile: SchoolProfile;
  db: AppDatabase;
  activeMenu: string;
  onLogout: () => void;
  onOpenSpreadsheetSync: () => void;
  onDownloadApp?: () => void;
  onChangePasswordClick?: () => void;
  isSyncing?: boolean;
  lastSyncedToSheets?: string;
  hasSheetsUrl?: boolean;
  onQuickSync?: () => Promise<void>;
}

export const Navbar: React.FC<NavbarProps> = ({
  onToggleSidebar,
  currentUser,
  profile,
  activeMenu,
  onLogout,
  onOpenSpreadsheetSync,
  onDownloadApp,
  isSyncing = false,
  lastSyncedToSheets,
  hasSheetsUrl = false,
  onQuickSync,
}) => {

  // Format breadcrumb title
  const getBreadcrumbTitle = (menu: string) => {
    switch (menu) {
      case 'admin-dashboard':
        return 'Dashboard Administrator';
      case 'admin-siswa':
        return 'Manajemen Data Siswa';
      case 'admin-guru':
        return 'Manajemen Data Guru';
      case 'admin-mapel':
        return 'Guru Mata Pelajaran';
      case 'admin-wali-kelas':
        return 'Penetapan Wali Kelas';
      case 'admin-setting':
        return 'Pengaturan Profil Sekolah';
      case 'guru-dashboard':
        return 'Dashboard Guru';
      case 'guru-jurnal':
        return 'Jurnal Pembelajaran Harian';
      case 'guru-penilaian':
        return 'Data Penilaian Rapor';
      case 'guru-absensi':
        return 'Absensi Siswa Harian';
      case 'guru-cetak-absen':
        return 'Cetak Rekap Absensi';
      case 'guru-cetak-rapor':
        return 'Cetak Rapor Siswa';
      default:
        return 'Sistem Informasi Guru';
    }
  };

  const formatShortTime = (isoStr?: string) => {
    if (!isoStr) return '';
    try {
      const d = new Date(isoStr);
      return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  };

  const handleDirectDownloadApp = () => {
    if (onDownloadApp) {
      onDownloadApp();
    }
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Left: 3-line hamburger button + breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          data-sidebar-toggle="true"
          onClick={onToggleSidebar}
          aria-label="Buka tutup sidebar"
          className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer shrink-0"
          title="Buka / Tutup Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Brand identity on mobile, Breadcrumb on desktop */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 min-w-0">
            <span className="font-semibold text-slate-700 whitespace-nowrap">SiApgus</span>
            <span>/</span>
            <span className="text-blue-600 font-bold truncate">
              {getBreadcrumbTitle(activeMenu)}
            </span>
          </div>

          <div className="sm:hidden flex items-center gap-2 min-w-0">
            <span className="text-xs font-bold text-slate-900 truncate max-w-32">
              {profile.namaSekolah || 'SiApgus'}
            </span>
          </div>
        </div>
      </div>

      {/* Right: Direct Download Aplikasi, Spreadsheet Sync & User badge */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Direct Install / Download Aplikasi Button (Non-ZIP, Non-HTML) */}
        <button
          type="button"
          onClick={handleDirectDownloadApp}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition cursor-pointer whitespace-nowrap shrink-0 shadow-2xs"
          title="Pasang / Download Aplikasi SiApgus ke Perangkat"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>Download Aplikasi</span>
        </button>

        {/* Spreadsheet Sync Button & Indicator */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onOpenSpreadsheetSync}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition cursor-pointer whitespace-nowrap shrink-0 ${
              hasSheetsUrl
                ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
            }`}
            title="Kelola Sinkronisasi Google Spreadsheet"
          >
            {isSyncing ? (
              <RefreshCw className="w-3.5 h-3.5 text-emerald-600 animate-spin shrink-0" />
            ) : hasSheetsUrl ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            ) : (
              <Database className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            )}

            <span className="hidden md:inline">
              {isSyncing
                ? 'Menyinkronkan...'
                : hasSheetsUrl
                ? `Tersinkron Spreadsheet${lastSyncedToSheets ? ` (${formatShortTime(lastSyncedToSheets)})` : ''}`
                : 'Integrasi Spreadsheet'}
            </span>
            <span className="md:hidden">
              {isSyncing ? 'Sync...' : 'Spreadsheet'}
            </span>
          </button>

          {/* Quick sync button if URL is connected */}
          {hasSheetsUrl && onQuickSync && (
            <button
              type="button"
              onClick={onQuickSync}
              disabled={isSyncing}
              className="p-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 rounded-lg transition cursor-pointer disabled:opacity-50 shrink-0"
              title="Sinkronkan Sekarang ke Google Spreadsheet"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            </button>
          )}
        </div>

        {/* User Badge */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
          <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-2xs overflow-hidden shrink-0">
            {currentUser.avatarUrl ? (
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.fullName}
                className="w-full h-full object-cover"
              />
            ) : (
              currentUser.fullName.charAt(0).toUpperCase()
            )}
          </div>
          <div className="hidden lg:block text-left text-xs">
            <p className="font-bold text-slate-800 truncate max-w-36" title={currentUser.fullName}>
              {currentUser.fullName}
            </p>
            <p className="text-[11px] text-slate-500 capitalize">
              {currentUser.role === 'admin' ? 'Administrator' : 'Guru'}
            </p>
          </div>
        </div>

        {/* Logout Quick Button */}
        <button
          type="button"
          onClick={onLogout}
          title="Keluar Aplikasi"
          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition cursor-pointer shrink-0"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};


