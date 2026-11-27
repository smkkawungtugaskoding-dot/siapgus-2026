import React from 'react';
import {
  X,
  Download,
  Smartphone,
  Monitor,
  ExternalLink,
  CheckCircle2,
  Share
} from 'lucide-react';

interface AppInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  isInIframe: boolean;
  onNativeInstall: () => Promise<boolean>;
}

export const AppInstallModal: React.FC<AppInstallModalProps> = ({
  isOpen,
  onClose,
  isInstallable,
  isInstalled,
  isIOS,
  isInIframe,
  onNativeInstall,
}) => {
  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '/';

  const handleInstallClick = async () => {
    const installed = await onNativeInstall();
    if (installed) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <img
              src="/pwa-192x192.png"
              alt="SiApgus App"
              className="w-10 h-10 rounded-xl shadow-xs border border-blue-100"
            />
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Pasang Aplikasi SiApgus
              </h3>
              <p className="text-[11px] text-slate-500">
                Aplikasi mandiri di Desktop &amp; HP (tanpa ZIP / tanpa HTML)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition cursor-pointer"
            aria-label="Tutup modal instalasi"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 text-xs text-slate-600">
          {isInstalled ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-800">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Aplikasi Sudah Terpasang</p>
                <p className="mt-0.5 text-[11px] text-emerald-700">
                  Anda sedang menjalankan SiApgus dalam mode aplikasi mandiri tanpa bilah browser.
                </p>
              </div>
            </div>
          ) : isInstallable ? (
            <div className="space-y-3">
              <p className="text-slate-700 leading-relaxed">
                Klik tombol di bawah untuk langsung memasang <strong>SiApgus</strong> sebagai aplikasi mandiri di perangkat Anda (muncul ikon di Desktop / Start Menu / Layar Utama HP).
              </p>
              <button
                type="button"
                onClick={handleInstallClick}
                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Pasang &amp; Buka Aplikasi Sekarang</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {isInIframe && (
                <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 space-y-2.5">
                  <p className="text-blue-900 font-semibold">
                    Buka di Jendela Penuh untuk Memasang Aplikasi
                  </p>
                  <p className="text-[11px] text-blue-800 leading-relaxed">
                    Browser membatasi instalasi aplikasi langsung dari dalam pratinjau tersemat. Buka aplikasi di tab baru, lalu klik ikon <strong>Install / Pasang</strong> di bilah alamat browser.
                  </p>
                  <a
                    href={currentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Buka Aplikasi di Tab Baru</span>
                  </a>
                </div>
              )}

              {isIOS ? (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-slate-800">
                    <Smartphone className="w-4 h-4 text-blue-600" />
                    <span>Cara Pasang di iPhone / iPad (Safari):</span>
                  </div>
                  <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-600">
                    <li className="flex items-center gap-1.5">
                      <span>1. Ketuk ikon</span>
                      <Share className="w-3.5 h-3.5 text-blue-600 inline" />
                      <strong>Bagikan (Share)</strong>
                      <span>di toolbar Safari.</span>
                    </li>
                    <li>2. Pilih menu <strong>Tambah ke Layar Utama (Add to Home Screen)</strong>.</li>
                    <li>3. Ketuk <strong>Tambah</strong> agar ikon aplikasi muncul di layar utama.</li>
                  </ol>
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-slate-800">
                    <Monitor className="w-4 h-4 text-blue-600" />
                    <span>Cara Pasang Langsung di Chrome / Edge / Android:</span>
                  </div>
                  <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-600">
                    <li>Klik ikon <strong>Install Aplikasi</strong> di pojok kanan bilah alamat browser, atau klik menu <strong>⋮</strong> &rarr; <strong>Simpan dan bagikan</strong> &rarr; <strong>Pasang SiApgus</strong>.</li>
                    <li>Aplikasi akan langsung terpasang di Desktop / HP dan dapat dibuka layaknya software biasa tanpa file ZIP maupun HTML.</li>
                  </ol>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 transition cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
