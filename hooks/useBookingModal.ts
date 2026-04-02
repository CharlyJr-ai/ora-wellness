'use client'

import { useState, useCallback } from 'react'

interface BookingModalState {
  isOpen: boolean
  selectedService: string
  prefilledData?: {
    date?: string
    time?: string
  }
}

interface UseBookingModalReturn {
  isOpen: boolean
  selectedService: string
  prefilledData?: { date?: string; time?: string }
  openModal: (service?: string, prefilledData?: { date?: string; time?: string }) => void
  closeModal: () => void
  setService: (service: string) => void
}

const initialState: BookingModalState = {
  isOpen: false,
  selectedService: '',
  prefilledData: undefined,
}

export function useBookingModal(): UseBookingModalReturn {
  const [state, setState] = useState<BookingModalState>(initialState)

  const openModal = useCallback(
    (service: string = '', prefilledData?: { date?: string; time?: string }) => {
      setState({
        isOpen: true,
        selectedService: service,
        prefilledData,
      })
      // Prevent body scroll when modal is open
      if (typeof document !== 'undefined') {
        document.body.style.overflow = 'hidden'
      }
    },
    []
  )

  const closeModal = useCallback(() => {
    setState(initialState)
    if (typeof document !== 'undefined') {
      document.body.style.overflow = ''
    }
  }, [])

  const setService = useCallback((service: string) => {
    setState((prev) => ({ ...prev, selectedService: service }))
  }, [])

  return {
    isOpen: state.isOpen,
    selectedService: state.selectedService,
    prefilledData: state.prefilledData,
    openModal,
    closeModal,
    setService,
  }
}
