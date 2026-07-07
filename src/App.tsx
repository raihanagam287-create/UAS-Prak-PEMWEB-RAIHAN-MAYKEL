import { useMemo, useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { DEFAULT_CATEGORIES, FilterType, Transaction, TransactionInput } from './types';
import { generateId } from './utils/format';
import SummaryStamps from './components/SummaryStamps';
import PerforatedDivider from './components/PerforatedDivider';
import TransactionForm from './components/TransactionForm';
import FilterBar from './components/FilterBar';
import TransactionLedger from './components/TransactionLedger';

const STORAGE_KEY = 'buku-saku:transactions';

export default function App() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>(STORAGE_KEY, []);
  const [editing, setEditing] = useState<Transaction | null>(null);

  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<FilterType>('semua');
  const [filterCategory, setFilterCategory] = useState<string>('semua');

  // --- CREATE & UPDATE ---
  function handleSubmit(input: TransactionInput) {
    if (editing) {
      setTransactions((prev) =>
        prev.map((t) => (t.id === editing.id ? { ...t, ...input } : t))
      );
      setEditing(null);
    } else {
      const newTransaction: Transaction = {
        ...input,
        id: generateId(),
        createdAt: Date.now(),
      };
      setTransactions((prev) => [...prev, newTransaction]);
    }
  }

  // --- DELETE ---
  function handleDelete(id: string) {
    const confirmDelete = window.confirm('Hapus catatan ini? Tindakan tidak bisa dibatalkan.');
    if (!confirmDelete) return;
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    if (editing?.id === id) setEditing(null);
  }

  function handleEdit(t: Transaction) {
    setEditing(t);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- Kategori unik untuk dropdown filter (gabungan default + kategori yang sudah dipakai) ---
  const categories = useMemo(() => {
    const used = transactions.map((t) => t.category);
    return Array.from(new Set([...DEFAULT_CATEGORIES, ...used])).sort();
  }, [transactions]);

  // --- SEARCH & FILTER ---
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return transactions.filter((t) => {
      const matchesSearch =
        q === '' ||
        t.note.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      const matchesType = filterType === 'semua' || t.type === filterType;
      const matchesCategory = filterCategory === 'semua' || t.category === filterCategory;
      return matchesSearch && matchesType && matchesCategory;
    });
  }, [transactions, search, filterType, filterCategory]);

  // --- Ringkasan dihitung dari SELURUH transaksi (bukan hasil filter) ---
  const { saldo, totalMasuk, totalKeluar } = useMemo(() => {
    let masuk = 0;
    let keluar = 0;
    for (const t of transactions) {
      if (t.type === 'pemasukan') masuk += t.amount;
      else keluar += t.amount;
    }
    return { saldo: masuk - keluar, totalMasuk: masuk, totalKeluar: keluar };
  }, [transactions]);

  return (
    <div className="min-h-screen bg-paper bg-paper-texture text-ink font-body">
      <header className="border-b-4 border-double border-forest/40 bg-paper/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-5 py-5 flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl text-forestDark tracking-tight">
              Buku Saku
            </h1>
            <p className="text-xs sm:text-sm text-inkFaint -mt-0.5">
              Catatan kas harian gaya buku tabungan
            </p>
          </div>
          <span className="hidden sm:flex items-center justify-center w-14 h-14 rounded-full border-2 border-dashed border-brass text-brass font-display text-xs text-center leading-tight rotate-6">
            Sejak
            <br />
            2026
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 py-8 flex flex-col gap-6">
        <SummaryStamps saldo={saldo} totalMasuk={totalMasuk} totalKeluar={totalKeluar} />

        <PerforatedDivider />

        <TransactionForm
          onSubmit={handleSubmit}
          editingTransaction={editing}
          onCancelEdit={() => setEditing(null)}
        />

        <FilterBar
          search={search}
          onSearchChange={setSearch}
          filterType={filterType}
          onFilterTypeChange={setFilterType}
          filterCategory={filterCategory}
          onFilterCategoryChange={setFilterCategory}
          categories={categories}
        />

        <TransactionLedger
          transactions={filtered}
          runningStart={0}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <p className="text-center text-xs text-inkFaint font-mono pb-4">
          {transactions.length} total catatan tersimpan di penyimpanan lokal browser ini.
        </p>
      </main>
    </div>
  );
}
