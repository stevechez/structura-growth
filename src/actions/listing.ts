'use server'

export async function generateListingCopy(prevState: any, formData: FormData) {
  // 1. Extract Data from Form
  // We use the 'name' attributes from the inputs
  const rawData = {
    address: formData.get('address'),
    price: formData.get('price'),
    sqft: formData.get('sqft'),
    beds: formData.get('beds'),
    baths: formData.get('baths'),
    avatar: formData.get('avatar'), // This comes from the Select
    features: formData.get('features'),
    gems: formData.get('gems'),
    timestamp: new Date().toISOString(),
  }

  // 2. Basic Validation
  if (!rawData.address || !rawData.features) {
    return { success: false, message: 'Please fill in the required fields.' }
  }

  // 3. Send to Make.com (The "Brain")
  // You will replace this URL with your actual Make.com Webhook URL later
  const WEBHOOK_URL = process.env.MAKE_WEBHOOK_URL || 'https://hook.us2.make.com/4ptqp0y0lktlz3clxfv4wncr7u2u7h8x';

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(rawData),
    })

    if (!response.ok) {
        throw new Error('Webhook failed')
    }

    // Success!
    return { success: true, message: 'Infrastructure Active: Assets are being generated.' }
    
  } catch (error) {
    console.error('Submission Error:', error)
    return { success: false, message: 'Connection Error: Could not reach the engine.' }
  }
}