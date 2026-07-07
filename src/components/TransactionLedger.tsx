import { Transaction } from '../types';
import { formatRupiah, formatTanggal } from '../utils/format';

interface Props {
  transactions: Transaction[];
  runningStart: number;
  onEdit: (t: Transaction) => void;
  onDelete: (id: string) => void;
}

export default function TransactionLedger({ transactions, runningStart, onEdit, onDelete }: Props) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-14 border border-dashed border-line rounded-2xl bg-white/40">
        <p className="font-display text-lg text-forestDark">Halaman ledger masih kosong</p>
        <p className="font-body text-sm text-inkFaint mt-1">
          Belum ada catatan yang cocok. Tambahkan transaksi baru atau ubah filter pencarian.
        </p>
      </div>
    );
  }

  // Urutkan berdasarkan tanggal menaik agar saldo berjalan (running balance) masuk akal,
  // lalu balik untuk ditampilkan dari yang terbaru di atas.
  const sortedAsc = [...transactions].sort((a, b) => {
    const dateDiff = a.date.localeCompare(b.date);
    return dateDiff !== 0 ? dateDiff : a.createdAt - b.createdAt;
  });

  let running = runningStart;
  const rows = sortedAsc.map((t) => {
    running += t.type === 'pemasukan' ? t.amount : -t.amount;
    return { t, balanceAfter: running };
  });
  rows.reverse();

  return (
    <div className="border border-line rounded-2xl overflow-hidden bg-white/60">
      <div
        className="hidden sm:grid grid-cols-[90px_1fr_110px_130px_130px_130px_auto] gap-2 px-4 py-2 bg-paperDark font-display text-[11px] uppercase tracking-wider text-forestDark border-b border-line"
        role="row"
      >
        <span>Tanggal</span>
        <span>Catatan</span>
        <span>Kategori</span>
        <span className="text-right">Masuk</span>
        <span className="text-right">Keluar</span>
        <span className="text-right">Saldo</span>
        <span className="sr-only">Aksi</span>
      </div>

      <ul aria-label="Daftar transaksi" className="divide-y divide-line">
        {rows.map(({ t, balanceAfter }, idx) => (
          <li
            key={t.id}
            className={`grid grid-cols-1 sm:grid-cols-[90px_1fr_110px_130px_130px_130px_auto] gap-1 sm:gap-2 px-4 py-3 items-center text-sm font-body ${
              idx % 2 === 0 ? 'bg-white/50' : 'bg-transparent'
            }`}
          >
            <span className="font-mono text-xs text-inkFaint">{formatTanggal(t.date)}</span>
            <span className="text-ink">
              {t.note || <span className="italic text-inkFaint">Tanpa catatan</span>}
            </span>
            <span>
              <span className="inline-block text-[11px] font-body px-2 py-0.5 rounded-full border border-brass text-brass">
                {t.category}
              </span>
            </span>
            <span className="text-right font-mono tabular-nums text-forest">
              {t.type === 'pemasukan' ? formatRupiah(t.amount) : '—'}
            </span>
            <span className="text-right font-mono tabular-nums text-brick">
              {t.type === 'pengeluaran' ? formatRupiah(t.amount) : '—'}
            </span>
            <span className="text-right font-mono tabular-nums font-semibold text-forestDark">
              {formatRupiah(balanceAfter)}
            </span>
            <span className="flex gap-2 justify-end sm:justify-center">
              <button
                onClick={() => onEdit(t)}
                aria-label={`Ubah transaksi ${t.note || t.category}`}
                className="text-xs px-2 py-1 rounded-full border border-forest text-forest hover:bg-forest hover:text-paper transition-colors"
              >
                Ubah
              </button>
              <button
                onClick={() => onDelete(t.id)}
                aria-label={`Hapus transaksi ${t.note || t.category}`}
                className="text-xs px-2 py-1 rounded-full border border-brick text-brick hover:bg-brick hover:text-paper transition-colors"
              >
                Hapus
              </button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
