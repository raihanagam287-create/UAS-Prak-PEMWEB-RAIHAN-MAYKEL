// Tipe transaksi: pemasukan atau pengeluaran
export type TransactionType = 'pemasukan' | 'pengeluaran';

// Daftar kategori bawaan (pengguna tetap bisa mengetik kategori bebas)
export const DEFAULT_CATEGORIES: string[] = [
  'Gaji',
  'Bonus',
  'Makanan',
  'Transportasi',
  'Tagihan',
  'Belanja',
  'Hiburan',
  'Kesehatan',
  'Pendidikan',
  'Lainnya',
];

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  date: string; // format ISO yyyy-mm-dd
  note: string;
  createdAt: number; // timestamp untuk sorting stabil
}

// Payload yang dipakai form (tanpa id & createdAt, keduanya dibuat otomatis)
export type TransactionInput = Omit<Transaction, 'id' | 'createdAt'>;

export type FilterType = TransactionType | 'semua';
