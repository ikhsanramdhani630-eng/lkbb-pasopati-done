declare module "midtrans-client" {
  type MidtransConfig = {
    isProduction: boolean
    serverKey: string
    clientKey: string
  }

  type SnapTransactionParameter = {
    transaction_details: {
      order_id: string
      gross_amount: number
    }

    item_details?: Array<{
      id: string
      price: number
      quantity: number
      name: string
      category?: string
      merchant_name?: string
    }>

    customer_details?: {
      first_name?: string
      last_name?: string
      email?: string
      phone?: string
    }

    enabled_payments?: string[]
  }

  type SnapTransactionResponse = {
    token?: string
    redirect_url?: string
  }

  type CoreApiStatusResponse = {
    order_id?: string
    transaction_id?: string
    transaction_status?: string
    payment_type?: string
    fraud_status?: string
    gross_amount?: string
    status_code?: string
    status_message?: string
    transaction_time?: string
    settlement_time?: string
    currency?: string
  }

  class Snap {
    constructor(config: MidtransConfig)

    createTransaction(
      parameter: SnapTransactionParameter,
    ): Promise<SnapTransactionResponse>
  }

  class CoreApi {
    constructor(config: MidtransConfig)

    transaction: {
      status(
        orderId: string,
      ): Promise<CoreApiStatusResponse>
    }
  }

  const midtransClient: {
    Snap: typeof Snap
    CoreApi: typeof CoreApi
  }

  export default midtransClient
}