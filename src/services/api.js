export const submitConsultation = async (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Consultation request submitted successfully.',
        payload: data,
      })
    }, 1200)
  })
}

export const submitContact = async (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Your message has been received successfully.',
        payload: data,
      })
    }, 1000)
  })
}
