export {}

type MidtransResult = Record<
  string,
  unknown
>

declare global {
  interface Window {
    snap?: {
      pay: (
        token: string,
        options?: {
          language?: "id" | "en"
          onSuccess?: (
            result: MidtransResult,
          ) => void
          onPending?: (
            result: MidtransResult,
          ) => void
          onError?: (
            result: MidtransResult,
          ) => void
          onClose?: () => void
        },
      ) => void

      hide: () => void
    }
  }
}