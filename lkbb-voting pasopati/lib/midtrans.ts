import midtransClient from "midtrans-client"

type CreateSnapTokenInput = {
  orderId: string
  teamId: string
  voterName: string
  voteQuantity: number
  grossAmount: number
}

type SnapTransactionResponse = {
  token?: string
  redirect_url?: string
}

type SnapExpiry = {
  start_time: string
  unit: "minutes"
  duration: number
}

type MidtransApiResponse = {
  [key: string]: unknown
  error_messages?: string[]
  status_code?: string
  status_message?: string
  transaction_status?: string
  order_id?: string
  transaction_id?: string
}

/**
 * ============================================================
 * MIDTRANS CONFIG
 * ============================================================
 */

function getMidtransConfig() {
  const serverKey =
    process.env.MIDTRANS_SERVER_KEY?.trim()

  const clientKey =
    process.env.MIDTRANS_CLIENT_KEY?.trim()

  const isProduction =
    process.env.MIDTRANS_IS_PRODUCTION === "true"

  if (!serverKey) {
    throw new Error(
      "MIDTRANS_SERVER_KEY belum dikonfigurasi.",
    )
  }

  if (!clientKey) {
    throw new Error(
      "MIDTRANS_CLIENT_KEY belum dikonfigurasi.",
    )
  }

  return {
    serverKey,
    clientKey,
    isProduction,
  }
}

/**
 * ============================================================
 * WAKTU PENUTUPAN VOTING
 * ============================================================
 *
 * Contoh:
 *
 * VOTING_CLOSE_AT=2026-10-25T12:00:00+07:00
 */

function getVotingCloseAt() {
  const raw =
    process.env.VOTING_CLOSE_AT?.trim()

  if (!raw) {
    return null
  }

  const closeAt =
    new Date(raw)

  if (
    Number.isNaN(
      closeAt.getTime(),
    )
  ) {
    throw new Error(
      "VOTING_CLOSE_AT tidak valid. Gunakan format ISO, misalnya 2026-10-25T12:00:00+07:00.",
    )
  }

  return closeAt
}

/**
 * ============================================================
 * FORMAT WAKTU MIDTRANS
 * ============================================================
 *
 * Midtrans membutuhkan:
 *
 * YYYY-MM-DD HH:mm:ss +0700
 */

function formatMidtransStartTime(
  date: Date,
) {
  const parts =
    new Intl.DateTimeFormat(
      "en-US",
      {
        timeZone:
          "Asia/Jakarta",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23",
      },
    ).formatToParts(date)

  const values: Record<
    string,
    string
  > = {}

  for (const part of parts) {
    if (
      part.type !==
      "literal"
    ) {
      values[part.type] =
        part.value
    }
  }

  const year =
    values.year

  const month =
    values.month

  const day =
    values.day

  const hour =
    values.hour

  const minute =
    values.minute

  const second =
    values.second

  if (
    !year ||
    !month ||
    !day ||
    !hour ||
    !minute ||
    !second
  ) {
    throw new Error(
      "Gagal memformat waktu Midtrans.",
    )
  }

  return `${year}-${month}-${day} ${hour}:${minute}:${second} +0700`
}

/**
 * ============================================================
 * HITUNG EXPIRY QRIS SESUAI DEADLINE VOTING
 * ============================================================
 *
 * Tujuan:
 *
 * QRIS harus berhenti berlaku tepat pada VOTING_CLOSE_AT.
 *
 * Midtrans Snap menggunakan expiry dalam satuan MENIT dan
 * custom expiry blanket Snap memiliki minimum 5 menit.
 *
 * Karena itu kita tidak lagi memakai waktu transaksi sebagai
 * start_time ketika voting sudah mendekati deadline.
 *
 * Kita mengunci TITIK AKHIR expiry ke votingCloseAt.
 *
 * Contoh:
 *
 * Voting tutup 12:00:00
 * Transaksi dibuat 11:59:00
 *
 * -> duration = 5 menit
 * -> start_time = 11:55:00
 * -> expiry tepat 12:00:00
 *
 * Transaksi dibuat 11:59:37
 *
 * -> duration = 5 menit
 * -> start_time = 11:55:00
 * -> expiry tepat 12:00:00
 *
 * Jadi walaupun duration yang dikirim ke Midtrans adalah
 * 5 menit karena batas minimum Snap, waktu BERAKHIR-nya
 * tetap sama, yaitu waktu penutupan voting.
 *
 * Untuk sisa waktu lebih dari 5 menit, duration dibulatkan
 * ke atas ke menit berikutnya lalu start_time dimundurkan
 * sehingga titik akhirnya tetap persis votingCloseAt.
 *
 * Dengan cara ini transaksi tetap boleh dibuat sampai detik
 * terakhir sebelum voting ditutup.
 */

function getSnapExpiry(
  now: Date,
  closeAt: Date,
): SnapExpiry {
  const remainingMilliseconds =
    closeAt.getTime() -
    now.getTime()

  /**
   * Jika waktu voting sudah lewat,
   * transaksi tidak boleh dibuat.
   */

  if (
    remainingMilliseconds <=
    0
  ) {
    throw new Error(
      "Voting sudah ditutup. Transaksi baru tidak dapat dibuat.",
    )
  }

  /**
   * Midtrans Snap custom expiry menggunakan
   * satuan menit.
   *
   * Minimum custom expiry yang digunakan
   * untuk blanket expiry adalah 5 menit.
   */

  const minimumSnapExpiryMinutes =
    5

  /**
   * CEIL digunakan supaya titik akhir
   * tidak pernah berada sebelum deadline.
   *
   * Contoh:
   *
   * Sisa 1 menit 23 detik
   *
   * ceil(83 / 60)
   * = 2 menit
   *
   * Kemudian start_time dimundurkan
   * dari closeAt sehingga expiry akhirnya
   * tetap tepat pada closeAt.
   */

  const remainingMinutes =
    Math.ceil(
      remainingMilliseconds /
        60000,
    )

  const duration =
    Math.max(
      minimumSnapExpiryMinutes,
      remainingMinutes,
    )

  /**
   * Maksimum custom expiry Snap = 7 hari.
   *
   * Jika sisa waktu voting masih lebih dari 7 hari,
   * expiry tidak bisa dikunci ke votingCloseAt karena
   * Midtrans menolak duration di atas 7 hari.
   *
   * Dalam kondisi ini expiry dimulai sekarang dan dibatasi
   * tepat di batas maksimum Midtrans. Pembeli tetap bisa
   * membayar, dan transaksi yang tidak dibayar akan
   * kedaluwarsa lebih awal dari penutupan voting.
   */

  const maximumSnapExpiryMinutes =
    7 * 24 * 60

  if (
    duration >
    maximumSnapExpiryMinutes
  ) {
    return {
      start_time:
        formatMidtransStartTime(now),

      unit: "minutes",

      duration:
        maximumSnapExpiryMinutes,
    }
  }

  /**
   * ==========================================================
   * KUNCI TITIK AKHIR EXPIRY KE DEADLINE VOTING
   * ==========================================================
   *
   * Rumus:
   *
   * end =
   * start_time + duration
   *
   * Kita ingin:
   *
   * end = closeAt
   *
   * Maka:
   *
   * start_time =
   * closeAt - duration
   *
   * Dengan demikian expiry selalu berakhir
   * tepat pada waktu penutupan voting.
   */

  const expiryStartAt =
    new Date(
      closeAt.getTime() -
        duration * 60000,
    )

  return {
    start_time:
      formatMidtransStartTime(
        expiryStartAt,
      ),

    unit: "minutes",

    duration,
  }
}

/**
 * ============================================================
 * FORMAT ERROR MIDTRANS
 * ============================================================
 *
 * Midtrans dapat mengembalikan:
 *
 * {
 *   error_messages: [...]
 * }
 *
 * Kita ubah menjadi Error biasa agar route API
 * dapat menampilkan pesan yang jelas ketika development.
 */

function extractMidtransError(
  error: unknown,
) {
  if (
    error &&
    typeof error ===
      "object"
  ) {
    const candidate =
      error as {
        message?: unknown
        httpStatusCode?: unknown
        ApiResponse?: unknown
        apiResponse?: unknown
        data?: unknown
      }

    const responses = [
      candidate.ApiResponse,
      candidate.apiResponse,
      candidate.data,
    ]

    for (
      const response of
        responses
    ) {
      if (
        response &&
        typeof response ===
          "object"
      ) {
        const data =
          response as MidtransApiResponse

        if (
          Array.isArray(
            data.error_messages,
          ) &&
          data.error_messages.length
        ) {
          return data.error_messages.join(
            " | ",
          )
        }

        if (
          typeof data.status_message ===
          "string"
        ) {
          return data.status_message
        }
      }
    }

    if (
      typeof candidate.message ===
      "string"
    ) {
      return candidate.message
    }
  }

  if (
    error instanceof Error
  ) {
    return error.message
  }

  return "Unknown Midtrans error."
}

/**
 * ============================================================
 * CREATE SNAP TOKEN
 * ============================================================
 */

export async function createSnapToken({
  orderId,
  teamId,
  voterName,
  voteQuantity,
  grossAmount,
}: CreateSnapTokenInput) {
  const {
    serverKey,
    clientKey,
    isProduction,
  } =
    getMidtransConfig()

  const snap =
    new midtransClient.Snap({
      isProduction,
      serverKey,
      clientKey,
    })

  const now =
    new Date()

  const enabledPayments =
    (process.env.MIDTRANS_ENABLED_PAYMENTS ?? "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean)

  const votingCloseAt =
    getVotingCloseAt()

  /**
   * Ambil tipe parameter asli dari library.
   */

  type SnapCreateParameter =
    Parameters<
      typeof snap.createTransaction
    >[0]

  /**
   * Tambahkan parameter Snap
   * yang dibutuhkan aplikasi kita.
   */

  type ExtendedSnapCreateParameter =
    SnapCreateParameter & {
      enabled_payments?: string[]
      custom_field1?: string
      custom_field2?: string
      custom_field3?: string
      expiry?: SnapExpiry
    }

  const parameter:
    ExtendedSnapCreateParameter =
    {
      transaction_details: {
        order_id:
          orderId,

        gross_amount:
          grossAmount,
      },

      /*
       * --------------------------------------------------------
       * METODE PEMBAYARAN
       * --------------------------------------------------------
       *
       * Default: tidak membatasi channel sehingga Snap
       * menampilkan semua metode yang aktif di akun Midtrans.
       *
       * Batasi lewat env bila diinginkan, contoh:
       *
       * MIDTRANS_ENABLED_PAYMENTS=other_qris
       * MIDTRANS_ENABLED_PAYMENTS=qris,gopay,shopeepay
       */

      ...(enabledPayments.length
        ? {
            enabled_payments:
              enabledPayments,
          }
        : {}),

      /**
       * Informasi tambahan transaksi.
       */

      custom_field1:
        teamId,

      custom_field2:
        voterName,

      custom_field3:
        String(
          voteQuantity,
        ),
    }

  /**
   * ==========================================================
   * EXPIRY MENGIKUTI DEADLINE VOTING
   * ==========================================================
   */

  if (
    votingCloseAt
  ) {
    const expiry =
      getSnapExpiry(
        now,
        votingCloseAt,
      )

    parameter.expiry =
      expiry
  }

  /**
   * ==========================================================
   * DEBUG REQUEST
   * ==========================================================
   *
   * Tidak menampilkan Server Key.
   *
   * expiryAt menunjukkan batas akhir QRIS
   * yang kita targetkan.
   */

  console.log(
    "MIDTRANS CREATE TRANSACTION:",
    {
      orderId,

      grossAmount,

      payment:
        enabledPayments.length
          ? enabledPayments.join(",")
          : "all",

      votingCloseAt:
        votingCloseAt?.toISOString() ??
        null,

      expiry:
        parameter.expiry ??
        null,

      expiryAt:
        votingCloseAt?.toISOString() ??
        null,
    },
  )

  /**
   * ==========================================================
   * CREATE TRANSACTION
   * ==========================================================
   */

  try {
    const response =
      (await snap.createTransaction(
        parameter,
      )) as SnapTransactionResponse

    if (
      !response?.token
    ) {
      throw new Error(
        "Midtrans tidak mengembalikan Snap Token.",
      )
    }

    return response.token
  } catch (
    error
  ) {
    const message =
      extractMidtransError(
        error,
      )

    console.error(
      "MIDTRANS CREATE TRANSACTION ERROR:",
      {
        orderId,
        message,
        rawError:
          error,
      },
    )

    throw new Error(
      `Midtrans: ${message}`,
    )
  }
}

/**
 * ============================================================
 * MIDTRANS HTTP REQUEST HELPER
 * ============================================================
 *
 * Digunakan untuk:
 *
 * - Get Status
 * - Cancel Transaction
 *
 * Kita menggunakan HTTP API langsung agar tidak tergantung
 * pada declaration CoreApi dari midtrans-client.
 */

async function midtransRequest(
  path: string,
  options?: {
    method?:
      | "GET"
      | "POST"
  },
) {
  const {
    serverKey,
    isProduction,
  } =
    getMidtransConfig()

  const baseUrl =
    isProduction
      ? "https://api.midtrans.com"
      : "https://api.sandbox.midtrans.com"

  const auth =
    Buffer.from(
      `${serverKey}:`,
    ).toString(
      "base64",
    )

  const response =
    await fetch(
      `${baseUrl}${path}`,
      {
        method:
          options?.method ??
          "GET",

        headers: {
          Accept:
            "application/json",

          "Content-Type":
            "application/json",

          Authorization:
            `Basic ${auth}`,
        },

        cache:
          "no-store",
      },
    )

  const text =
    await response.text()

  let data:
    MidtransApiResponse

  try {
    data =
      text
        ? (JSON.parse(
            text,
          ) as MidtransApiResponse)
        : {}
  } catch {
    throw new Error(
      `Midtrans mengembalikan response yang bukan JSON. HTTP ${response.status}.`,
    )
  }

  if (
    !response.ok
  ) {
    const message =
      Array.isArray(
        data.error_messages,
      )
        ? data.error_messages.join(
            " | ",
          )
        : typeof data.status_message ===
            "string"
          ? data.status_message
          : `HTTP ${response.status}`

    throw new Error(
      `Midtrans HTTP ${response.status}: ${message}`,
    )
  }

  return data
}

/**
 * ============================================================
 * GET STATUS TRANSAKSI MIDTRANS
 * ============================================================
 *
 * Endpoint:
 *
 * GET /v2/{order_id}/status
 */

export async function getMidtransTransactionStatus(
  orderId: string,
) {
  try {
    const response =
      await midtransRequest(
        `/v2/${encodeURIComponent(
          orderId,
        )}/status`,
        {
          method:
            "GET",
        },
      )

    return response
  } catch (
    error
  ) {
    console.error(
      "MIDTRANS GET STATUS ERROR:",
      {
        orderId,
        error,
      },
    )

    throw error
  }
}

/**
 * ============================================================
 * CANCEL TRANSAKSI MIDTRANS
 * ============================================================
 *
 * Digunakan untuk transaksi yang masih PENDING
 * ketika voting sudah ditutup.
 *
 * Endpoint resmi:
 *
 * POST /v2/{order_id}/cancel
 */

export async function cancelMidtransTransaction(
  orderId: string,
) {
  try {
    const response =
      await midtransRequest(
        `/v2/${encodeURIComponent(
          orderId,
        )}/cancel`,
        {
          method:
            "POST",
        },
      )

    return response
  } catch (
    error
  ) {
    console.error(
      "MIDTRANS CANCEL TRANSACTION ERROR:",
      {
        orderId,
        error,
      },
    )

    throw error
  }
}

/**
 * ============================================================
 * EXPIRE TRANSAKSI MIDTRANS
 * ============================================================
 *
 * Digunakan sebagai alternatif cancel untuk transaksi
 * yang masih PENDING.
 *
 * Endpoint:
 *
 * POST /v2/{order_id}/expire
 */

export async function expireMidtransTransaction(
  orderId: string,
) {
  try {
    const response =
      await midtransRequest(
        `/v2/${encodeURIComponent(
          orderId,
        )}/expire`,
        {
          method:
            "POST",
        },
      )

    return response
  } catch (
    error
  ) {
    console.error(
      "MIDTRANS EXPIRE TRANSACTION ERROR:",
      {
        orderId,
        error,
      },
    )

    throw error
  }
}