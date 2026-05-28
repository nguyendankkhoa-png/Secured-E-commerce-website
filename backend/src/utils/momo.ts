import crypto from 'crypto'
import axios from 'axios'

interface MoMoPaymentRequest {
  orderId: string
  amount: number
  orderInfo: string
  returnUrl: string
  notifyUrl: string
  requestId: string
}

const generateSignature = (data: string, secretKey: string): string => {
  return crypto.createHmac('sha256', secretKey).update(data).digest('hex')
}

export const createMoMoPayment = async (payment: MoMoPaymentRequest) => {
  const partnerCode = process.env.MOMO_PARTNER_CODE
  const accessKey = process.env.MOMO_ACCESS_KEY
  const secretKey = process.env.MOMO_SECRET_KEY
  const endpoint = process.env.MOMO_ENDPOINT

  if (!partnerCode || !accessKey || !secretKey || !endpoint) {
    throw new Error('MoMo credentials not configured')
  }

  const requestBody = {
    partnerCode,
    partnerTransId: payment.requestId,
    orderId: payment.orderId,
    amount: payment.amount,
    orderInfo: payment.orderInfo,
    orderGroupId: '',
    autoCapture: true,
    requestType: 'captureWallet',
    extraData: '',
    returnUrl: payment.returnUrl,
    notifyUrl: payment.notifyUrl,
    lang: 'vi'
  }

  // Create signature
  const rawSignature = `accessKey=${accessKey}&amount=${payment.amount}&extraData=&ipnUrl=${payment.notifyUrl}&notifyUrl=${payment.notifyUrl}&orderId=${payment.orderId}&orderInfo=${payment.orderInfo}&orderGroupId=&partnerCode=${partnerCode}&partnerTransId=${payment.requestId}&redirectUrl=${payment.returnUrl}&requestId=${payment.requestId}&requestType=captureWallet`

  const signature = generateSignature(rawSignature, secretKey)

  try {
    const response = await axios.post(endpoint, {
      ...requestBody,
      signature
    })

    return response.data
  } catch (error) {
    console.error('MoMo API Error:', error)
    throw error
  }
}

export const verifyMoMoSignature = (data: any, signature: string): boolean => {
  const secretKey = process.env.MOMO_SECRET_KEY || ''

  // Reconstruct the signature data from response
  const rawSignature = `accessKey=${process.env.MOMO_ACCESS_KEY}&amount=${data.amount}&extraData=${data.extraData}&message=${data.message}&orderId=${data.orderId}&orderInfo=${data.orderInfo}&orderType=${data.orderType}&partnerCode=${data.partnerCode}&payType=${data.payType}&requestId=${data.requestId}&responseTime=${data.responseTime}&resultCode=${data.resultCode}&transId=${data.transId}`

  const calculatedSignature = generateSignature(rawSignature, secretKey)

  return calculatedSignature === signature
}
