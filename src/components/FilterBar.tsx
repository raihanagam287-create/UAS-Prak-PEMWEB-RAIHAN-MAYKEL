import { FilterType } from '../types';

interface Props {
  search: string;
  onSearchChange: (v: string) => void;
  filterType: FilterType;
  onFilterTypeChange: (v: FilterType) => void;
  filterCategory: string;
  onFilterCategoryChange: (v: string) => void;
  categories: string[];
}

export default function FilterBar({
  search,
  onSearchChange,
  filterType,
  onFilterTypeChange,
  filterCategory,
  onFilterCategoryChange,
  categories,
}: Props) {
  return (
    <div
      role="search"
      aria-label="Pencarian dan filter transaksi"
      className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between bg-paperDark/70 border border-line rounded-2xl p-4"
    >
      <label className="flex items-center gap-2 flex-1 bg-white border border-line rounded-full px-4 py-2">
        <span aria-hidden="true" className="text-inkFaint">⌕</span>
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari catatan atau kategori..."
          className="w-full font-body text-sm bg-transparent focus:outline-none"
          aria-label="Cari transaksi"
        />
      </label>

      <div className="flex gap-3">
        <label className="flex flex-col gap-1">
          <span className="sr-only">Filter jenis transaksi</span>
          <select
            value={filterType}
            onChange={(e) => onFilterTypeChange(e.target.value as FilterType)}
            className="font-body text-sm border border-line rounded-full px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-forest/40"
          >
            <option value="semua">Semua Jenis</option>
            <option value="pemasukan">Pemasukan</option>
            <option value="pengeluaran">Pengeluaran</option>
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="sr-only">Filter kategori</span>
          <select
            value={filterCategory}
            onChange={(e) => onFilterCategoryChange(e.target.value)}
            className="font-body text-sm border border-line rounded-full px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-forest/40"
          >
            <option value="semua">Semua Kategori</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
