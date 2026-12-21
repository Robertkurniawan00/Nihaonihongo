import { useState } from "react";
import { Lock, CloudUpload, CloudDownload, ChevronDown, ChevronUp } from "lucide-react";
import { exportAllBackupJson, type FullBackupPayload } from "../utils/storage";
import {
  decryptBackupJson,
  encryptBackupJson,
  webdavDownload,
  webdavUpload,
} from "../utils/cryptoBackup";

interface EncryptedSyncPanelProps {
  todayStr: string;
  lang: "id" | "en";
  onApplyBackupPayload: (rawPlainJson: string) => FullBackupPayload;
}

export default function EncryptedSyncPanel({
  todayStr,
  lang,
  onApplyBackupPayload,
}: EncryptedSyncPanelProps) {
  const isEn = lang === "en";
  const [open, setOpen] = useState(false);
  const [passphrase, setPassphrase] = useState("");
  const [davUrl, setDavUrl] = useState("");
  const [davUser, setDavUser] = useState("");
  const [davPass, setDavPass] = useState("");
  const [status, setStatus] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const handleExportEncrypted = async () => {
    try {
      setBusy(true);
      const raw = exportAllBackupJson(todayStr);
      const enc = await encryptBackupJson(raw, passphrase);
      const blob = new Blob([enc], { type: "application/json;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `nihaonihongo_encrypted_${todayStr}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus({
        kind: "ok",
        text: isEn ? "Encrypted backup downloaded (AES-256-GCM)." : "Backup terenkripsi diunduh (AES-256-GCM).",
      });
    } catch (err) {
      setStatus({ kind: "err", text: err instanceof Error ? err.message : "Encryption failed." });
    } finally {
      setBusy(false);
    }
  };

  const handleImportEncrypted = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setBusy(true);
      const env = await file.text();
      const plain = await decryptBackupJson(env, passphrase);
      onApplyBackupPayload(plain);
      setStatus({
        kind: "ok",
        text: isEn ? "Encrypted backup decrypted and restored." : "Backup terenkripsi berhasil dipulihkan.",
      });
    } catch (err) {
      setStatus({ kind: "err", text: err instanceof Error ? err.message : "Decryption failed." });
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };

  const handleDavPush = async () => {
    if (!davUrl.trim()) {
      setStatus({ kind: "err", text: isEn ? "Enter WebDAV endpoint URL." : "Isi URL WebDAV terlebih dahulu." });
      return;
    }
    try {
      setBusy(true);
      const raw = exportAllBackupJson(todayStr);
      const body = passphrase.length >= 6 ? await encryptBackupJson(raw, passphrase) : raw;
      await webdavUpload(davUrl.trim(), body, davUser, davPass);
      setStatus({
        kind: "ok",
        text:
          passphrase.length >= 6
            ? isEn
              ? "Encrypted backup uploaded to WebDAV."
              : "Backup terenkripsi terkirim ke WebDAV."
            : isEn
            ? "Backup uploaded to WebDAV."
            : "Backup terkirim ke WebDAV.",
      });
    } catch (err) {
      setStatus({ kind: "err", text: err instanceof Error ? err.message : "WebDAV upload error." });
    } finally {
      setBusy(false);
    }
  };

  const handleDavPull = async () => {
    if (!davUrl.trim()) {
      setStatus({ kind: "err", text: isEn ? "Enter WebDAV endpoint URL." : "Isi URL WebDAV terlebih dahulu." });
      return;
    }
    try {
      setBusy(true);
      const raw = await webdavDownload(davUrl.trim(), davUser, davPass);
      const isEncrypted = raw.includes("nihaonihongo-encrypted-backup");
      const plain = isEncrypted ? await decryptBackupJson(raw, passphrase) : raw;
      onApplyBackupPayload(plain);
      setStatus({
        kind: "ok",
        text: isEn ? "Backup pulled and restored from WebDAV." : "Backup berhasil ditarik dari WebDAV.",
      });
    } catch (err) {
      setStatus({ kind: "err", text: err instanceof Error ? err.message : "WebDAV download error." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-panel border b-hairline rounded-md overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full px-4 py-3 flex items-center justify-between text-xs font-medium ink hover-surface transition"
      >
        <span className="flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 ink-2" />
          {isEn
            ? "Encrypted Backup (AES-256-GCM) & Optional WebDAV Sync"
            : "Backup Terenkripsi (AES-256-GCM) & Sinkronisasi WebDAV Opsional"}
        </span>
        {open ? <ChevronUp className="w-4 h-4 ink-3" /> : <ChevronDown className="w-4 h-4 ink-3" />}
      </button>

      {open && (
        <div className="px-4 pb-4 pt-2 border-t b-hairline space-y-3 text-xs">
          <p className="ink-3">
            {isEn
              ? "Passphrases and WebDAV credentials are kept only in memory for the current action and are never saved."
              : "Kata sandi enkripsi dan kredensial WebDAV hanya dipakai di memori saat aksi berjalan dan tidak pernah disimpan."}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="password"
              value={passphrase}
              onChange={(e) => setPassphrase(e.target.value)}
              placeholder={isEn ? "Encryption passphrase (min 6 chars)" : "Passphrase enkripsi (min 6 karakter)"}
              className="px-3 py-1.5 rounded bg-canvas border b-hairline ink focus:outline-none focus:b-strong"
            />
            <div className="flex gap-2">
              <button
                type="button"
                disabled={busy || passphrase.length < 6}
                onClick={() => void handleExportEncrypted()}
                className="flex-1 px-3 py-1.5 rounded bg-surface border b-hairline hover:b-strong ink disabled:opacity-40 font-medium"
              >
                {isEn ? "Export Encrypted" : "Ekspor Terenkripsi"}
              </button>
              <label className="flex-1 px-3 py-1.5 rounded bg-surface border b-hairline hover:b-strong ink text-center font-medium cursor-pointer">
                {isEn ? "Restore Encrypted" : "Pulihkan"}
                <input
                  type="file"
                  accept=".json"
                  onChange={(e) => void handleImportEncrypted(e)}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t b-hairline">
            <input
              type="url"
              value={davUrl}
              onChange={(e) => setDavUrl(e.target.value)}
              placeholder="https://cloud.example/dav/nihao.json"
              className="px-3 py-1.5 rounded bg-canvas border b-hairline ink focus:outline-none focus:b-strong sm:col-span-3"
            />
            <input
              type="text"
              value={davUser}
              onChange={(e) => setDavUser(e.target.value)}
              placeholder={isEn ? "WebDAV Username" : "Username WebDAV"}
              className="px-3 py-1.5 rounded bg-canvas border b-hairline ink focus:outline-none focus:b-strong"
            />
            <input
              type="password"
              value={davPass}
              onChange={(e) => setDavPass(e.target.value)}
              placeholder={isEn ? "WebDAV Password" : "Password WebDAV"}
              className="px-3 py-1.5 rounded bg-canvas border b-hairline ink focus:outline-none focus:b-strong"
            />
            <div className="flex gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleDavPush()}
                className="flex-1 px-2.5 py-1.5 rounded bg-surface border b-hairline hover:b-strong ink disabled:opacity-40 inline-flex items-center justify-center gap-1"
              >
                <CloudUpload className="w-3.5 h-3.5" /> Push
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleDavPull()}
                className="flex-1 px-2.5 py-1.5 rounded bg-surface border b-hairline hover:b-strong ink disabled:opacity-40 inline-flex items-center justify-center gap-1"
              >
                <CloudDownload className="w-3.5 h-3.5" /> Pull
              </button>
            </div>
          </div>

          {status && (
            <p className={`font-mono text-[11px] ${status.kind === "ok" ? "text-emerald-400" : "text-rose-400"}`}>
              {status.text}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
