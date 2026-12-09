export function formatRupiahShort(value: number): string {
  if (value >= 1_000_000_000_000) {
    // Di atas atau sama dengan 1 Triliun
    return `${(value / 1_000_000_000_000).toFixed(2)} T`;
  } else if (value >= 1_000_000_000) {
    // Di atas atau sama dengan 1 Miliar
    return `${(value / 1_000_000_000).toFixed(2)} M`;
  } else if (value >= 1_000_000) {
    // Di atas atau sama dengan 1 Juta
    return `${(value / 1_000_000).toFixed(2)} Jt`;
  }
  
  // Jika di bawah 1 juta, tampilkan angka normal dengan format ribuan biasa
  return new Intl.NumberFormat('id-ID').format(value);
}
