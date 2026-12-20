// Turns an axios error into a message we can show to the user
const getErrorMessage = (error) => {
  const data = error.response?.data

  if (data?.errors?.length > 0) return data.errors.join('. ')
  if (data?.message) return data.message
  if (error.request) return 'Cannot reach the server. Please check your connection.'
  return 'Something went wrong. Please try again.'
}

export default getErrorMessage
