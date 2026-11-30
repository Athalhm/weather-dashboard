import { Button } from '@/components/ui/button'

type ErrorStateProps = {
  error: Error
  onRetry: () => void
  isRetrying: boolean
}

const toFriendlyMessage = (error: Error) => {
  if (!navigator.onLine) return 'Sepertinya kamu sedang offline. Cek koneksi internet lalu coba lagi.'
  if (error.message.includes('429')) return 'Terlalu banyak permintaan. Tunggu sebentar lalu coba lagi.'
  return 'Data cuaca gagal dimuat. Server mungkin sedang bermasalah.'
}

export function ErrorState({ error, onRetry, isRetrying }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex h-72 flex-col items-center justify-center gap-3 rounded-lg border border-destructive/40 p-6 text-center"
    >
      <span className="text-4xl" aria-hidden="true">⚠️</span>
      <p className="font-medium">{toFriendlyMessage(error)}</p>
      <p className="text-xs text-muted-foreground">Detail: {error.message}</p>
      <Button onClick={onRetry} disabled={isRetrying}>
        {isRetrying ? 'Mencoba...' : 'Coba lagi'}
      </Button>
    </div>
  )
}