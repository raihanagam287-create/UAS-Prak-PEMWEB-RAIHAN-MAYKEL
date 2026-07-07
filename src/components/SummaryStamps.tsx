import { formatRupiah } from '../utils/format';

interface Props {
  saldo: number;
  totalMasuk: number;
  totalKeluar: number;
}

export default function SummaryStamps({ saldo, totalMasuk, totalKeluar }: Props) {
  return (
    <section aria-label="Ringkasan saldo" className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
      <Stamp
        label="Saldo Akhir"
        value={formatRupiah(saldo)}
        tone="forest"
        tilt="-rotate-1"
        sub="Total bersih saat ini"
      />
      <Stamp
        label="Pemasukan"
        value={formatRupiah(totalMasuk)}
        tone="brass"
        tilt="rotate-1"
        sub="Akumulasi seluruh masuk"
      />
      <Stamp
        label="Pengeluaran"
        value={formatRupiah(totalKeluar)}
        tone="brick"
        tilt="-rotate-1"
        sub="Akumulasi seluruh keluar"
      />
    </section>
  );
}

function Stamp({
  label,
  value,
  sub,
  tone,
  tilt,
}: {
  label: string;
  value: string;
  sub: string;
  tone: 'forest' | 'brass' | 'brick';
  tilt: string;
}) {
  const toneMap = {
    forest: 'border-forest text-forest',
    brass: 'border-brass text-brass',
    brick: 'border-brick text-brick',
  } as const;

  return (
    <div className={`relative bg-paper border-2 ${toneMap[tone]} rounded-full aspect-[2/1] sm:aspect-auto sm:h-36 flex flex-col items-center justify-center text-center px-4 ${tilt} shadow-[3px_3px_0_0_rgba(36,50,43,0.12)]`}>
      <div className={`absolute inset-1.5 rounded-full border border-dashed ${toneMap[tone]} opacity-50`} aria-hidden="true" />
      <p className="font-display uppercase tracking-[0.2em] text-[10px] sm:text-xs opacity-80">{label}</p>
      <p className="font-mono text-lg sm:text-2xl font-semibold mt-1 tabular-nums">{value}</p>
      <p className="text-[10px] sm:text-xs text-inkFaint font-body mt-0.5 hidden sm:block">{sub}</p>
    </div>
  );
}
