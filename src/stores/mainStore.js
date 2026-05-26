import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMainStore = defineStore('main', () => {
  const apiData = ref(null)
  const loading = ref(false)
  const formData = ref({
    firstName: '',
    lastName: '',
    email: ''
  })
  const submissionResult = ref(null)

  const fetchApiData = async () => {
    loading.value = true
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      apiData.value = await response.json()
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      loading.value = false
    }
  }

  const submitForm = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify({
          title: formData.value.firstName,
          body: formData.value.lastName,
          userId: 1,
          email: formData.value.email
        }),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      })
      submissionResult.value = await response.json()
      return submissionResult.value
    } catch (error) {
      console.error('Error submitting form:', error)
      throw error
    }
  }

  return {
    apiData,
    loading,
    formData,
    submissionResult,
    fetchApiData,
    submitForm
  }
})