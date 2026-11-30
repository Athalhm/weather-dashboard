export function EmptyState() {
  return (
    <div className="flex h-72 flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-6 text-center">
      <span className="text-4xl" aria-hidden="true">🌏</span>
      <p className="font-medium">Belum ada kota yang dipilih</p>
      <p className="text-sm text-muted-foreground">
        Ketik nama kota atau kabupaten di kotak pencarian, misalnya "Bandung" atau "Jayapura".
      </p>
    </div>
  )
}   