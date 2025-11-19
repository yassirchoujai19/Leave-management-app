import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { LeaveRequest } from '@/types'

export const useLeaveStore = defineStore(
  'leave',
  () => {
    const requests = ref<LeaveRequest[]>([])

    // Actions
    const addRequest = (payload: Omit<LeaveRequest, 'id' | 'status'>) => {
      requests.value.push({
        ...payload,
        id: Date.now(),
        status: 'pending',
      })
    }

    const updateRequest = (id: number, updates: Partial<LeaveRequest>) => {
      const idx = requests.value.findIndex((r) => r.id === id)
      if (idx > -1) requests.value[idx] = { ...requests.value[idx], ...updates }
    }

    const deleteRequest = (id: number) => {
      requests.value = requests.value.filter((r) => r.id !== id)
    }

    const approveRequest = (id: number) => updateRequest(id, { status: 'approved' })
    const rejectRequest = (id: number) => updateRequest(id, { status: 'rejected' })

    // Getters
    const totalRequests = computed(() => requests.value.length)
    const pendingRequests = computed(
      () => requests.value.filter((r) => r.status === 'pending').length,
    )
    const approvedRequests = computed(
      () => requests.value.filter((r) => r.status === 'approved').length,
    )
    const rejectedRequests = computed(
      () => requests.value.filter((r) => r.status === 'rejected').length,
    )

    // Bonus stats
    const requestsThisMonth = computed(() => {
      const now = new Date()
      const year = now.getFullYear()
      const month = now.getMonth()
      return requests.value.filter((r) => {
        const d = new Date(r.startDate)
        return d.getFullYear() === year && d.getMonth() === month
      }).length
    })

    const mostCommonLeaveType = computed(() => {
      if (!requests.value.length) return 'N/A'
      const map = requests.value.reduce(
        (acc, r) => {
          acc[r.leaveType] = (acc[r.leaveType] || 0) + 1
          return acc
        },
        {} as Record<string, number>,
      )
      return Object.entries(map).sort((a, b) => b[1] - a[1])[0][0]
    })

    const averageLeaveDuration = computed(() => {
      if (!requests.value.length) return 0
      const total = requests.value.reduce((sum, r) => {
        const days =
          Math.ceil((new Date(r.endDate).getTime() - new Date(r.startDate).getTime()) / 86400000) +
          1
        return sum + days
      }, 0)
      return Number((total / requests.value.length).toFixed(1))
    })

    return {
      requests,
      addRequest,
      updateRequest,
      deleteRequest,
      approveRequest,
      rejectRequest,
      totalRequests,
      pendingRequests,
      approvedRequests,
      rejectedRequests,
      requestsThisMonth,
      mostCommonLeaveType,
      averageLeaveDuration,
    }
  },
  {
    persist: true,
  },
)
