import { FormEvent, useEffect, useState } from 'react';
import { DEFAULT_CATEGORIES, Transaction, TransactionInput, TransactionType } from '../types';

interface Props {
  onSubmit: (input: TransactionInput) => void;
  editingTransaction: Transaction | null;
  onCancelEdit: () => void;
}

const today = () => new Date().toISOString().slice(0, 10);

const emptyForm: TransactionInput = {
  type: 'pengeluaran',
  amount: 0,
  category: DEFAULT_CATEGORIES[2],
  date: today(),
  note: '',
};

export default function TransactionForm({ onSubmit, editingTransaction, onCancelEdit }: Props) {
  const [form, setForm] = useState<TransactionInput>(emptyForm);
  const [error, setError] = useState<string>('');

  // Saat mode edit diaktifkan, isi form dengan data transaksi yang dipilih
  useEffect(() => {
    if (editingTransaction) {
      const { id: _id, createdAt: _createdAt, ...rest } = editingTransaction;
      setForm(rest);
      setError('');
    } else {
      setForm(emptyForm);
    }
  }, [editingTransaction]);

  function handleChange<K extends keyof TransactionInput>(key: K, value: TransactionInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!form.category.trim()) {
      setError('Kategori wajib diisi.');
      return;
    }
    if (!form.amount || form.amount <= 0) {
      setError('Nominal harus lebih besar dari 0.');
      return;
    }
    if (!form.date) {
      setError('Tanggal wajib diisi.');
      return;
    }

    setError('');
    onSubmit(form);
    if (!editingTransaction) {
      setForm(emptyForm);
    }
  }

  const isEditing = Boolean(editingTransaction);

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={isEditing ? 'Formulir ubah transaksi' : 'Formulir tambah transaksi'}
      className="bg-white/60 border border-line rounded-2xl p-5 sm:p-6 shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg sm:text-xl text-forestDark">
          {isEditing ? 'Ubah Catatan' : 'Catat Transaksi Baru'}
        </h2>
        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-sm font-body text-inkFaint hover:text-brick underline underline-offset-2"
          >
            Batalkan
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <fieldset className="sm:col-span-2">
          <legend className="text-xs font-body uppercase tracking-wide text-inkFaint mb-2">Jenis Transaksi</legend>
          <div className="flex gap-2" role="radiogroup" aria-label="Jenis transaksi">
            {(['pemasukan', 'pengeluaran'] as TransactionType[]).map((t) => (
              <button
                type="button"
                key={t}
                role="radio"
                aria-checked={form.type === t}
                onClick={() => handleChange('type', t)}
                className={`flex-1 py-2 rounded-full border-2 font-body text-sm font-medium capitalize transition-colors ${
                  form.type === t
                    ? t === 'pemasukan'
                      ? 'bg-brass/20 border-brass text-brassLight'
                      : 'bg-brick/10 border-brick text-brick'
                    : 'border-line text-inkFaint hover:border-ink/30'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-body uppercase tracking-wide text-inkFaint">Nominal (Rp)</span>
          <input
            type="number"
            min={0}
            inputMode="numeric"
            value={form.amount || ''}
            onChange={(e) => handleChange('amount', Number(e.target.value))}
            placeholder="0"
            className="font-mono border border-line rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-forest/40"
            required
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-body uppercase tracking-wide text-inkFaint">Tanggal</span>
          <input
            type="date"
            value={form.date}
            onChange={(e) => handleChange('date', e.target.value)}
            className="font-body border border-line rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-forest/40"
            required
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-body uppercase tracking-wide text-inkFaint">Kategori</span>
          <input
            list="kategori-list"
            value={form.category}
            onChange={(e) => handleChange('category', e.target.value)}
            placeholder="Pilih atau ketik kategori"
            className="font-body border border-line rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-forest/40"
            required
          />
          <datalist id="kategori-list">
            {DEFAULT_CATEGORIES.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-body uppercase tracking-wide text-inkFaint">Catatan (opsional)</span>
          <input
            type="text"
            value={form.note}
            onChange={(e) => handleChange('note', e.target.value)}
            placeholder="mis. Makan siang kantor"
            className="font-body border border-line rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-forest/40"
          />
        </label>
      </div>

      {error && (
        <p role="alert" className="text-brick text-sm font-body mt-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-5 w-full sm:w-auto px-6 py-2.5 rounded-full bg-forest text-paper font-body font-semibold hover:bg-forestDark transition-colors"
      >
        {isEditing ? 'Simpan Perubahan' : 'Tambah Catatan'}
      </button>
    </form>
  );
}
