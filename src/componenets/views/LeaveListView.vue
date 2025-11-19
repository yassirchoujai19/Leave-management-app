<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useLeaveStore } from '@/stores/leaveStore'
import LeaveRequestCard from '@/componenets/LeaveRequestCard.vue'
import { calculateLeaveDuration } from '@/composables/useDtaeUtils'
import type { LeaveRequest } from '@/types'

const store = useLeaveStore()

const searchQuery = ref('')
const statusFilter = ref<'all' | 'pending' | 'approved' | 'rejected'>('all')
const modalOpen = ref(false)
const isEditing = ref(false)
const editingId = ref<number | null>(null)

const form = reactive({
  employeeName: '',
  leaveType: 'Annual Leave',
  startDate: '',
  endDate: '',
})

const errors = reactive({ employeeName: '', startDate: '', endDate: '' })

const duration = computed(() => calculateLeaveDuration(form.startDate, form.endDate))

const filtered = computed(() =>
  store.requests.filter((r) => {
    if (statusFilter.value !== 'all' && r.status !== statusFilter.value) return false
    if (
      searchQuery.value &&
      !r.employeeName.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
      return false
    return true
  }),
)

const validate = () => {
  errors.employeeName = form.employeeName.trim() ? '' : 'Required'
  errors.startDate = form.startDate ? '' : 'Required'
  errors.endDate = form.endDate ? '' : 'Required'
  if (form.startDate && form.endDate && new Date(form.startDate) > new Date(form.endDate)) {
    errors.endDate = 'End date must be after start date'
  }
  return !errors.employeeName && !errors.startDate && !errors.endDate
}

const openCreate = () => {
  Object.assign(form, { employeeName: '', leaveType: 'Annual Leave', startDate: '', endDate: '' })
  isEditing.value = false
  editingId.value = null
  modalOpen.value = true
}

const openEdit = (req: LeaveRequest) => {
  Object.assign(form, {
    employeeName: req.employeeName,
    leaveType: req.leaveType,
    startDate: req.startDate,
    endDate: req.endDate,
  })
  isEditing.value = true
  editingId.value = req.id
  modalOpen.value = true
}

const save = () => {
  if (!validate()) return
  if (isEditing.value && editingId.value !== null) {
    store.updateRequest(editingId.value, form)
  } else {
    store.addRequest(form)
  }
  modalOpen.value = false
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4">
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <h1 class="text-4xl font-bold">Leave Requests</h1>
      <button @click="openCreate" class="btn btn-primary">New Request</button>
    </div>

    <div class="flex flex-col sm:flex-row gap-4 mb-8">
      <input
        v-model="searchQuery"
        placeholder="Search employee..."
        class="input input-bordered flex-1 max-w-md"
      />
      <select v-model="statusFilter" class="select select-bordered w-full sm:w-48">
        <option value="all">All</option>
        <option value="pending">Pending</option>
        <option value="approved">Approved</option>
        <option value="rejected">Rejected</option>
      </select>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <LeaveRequestCard
        v-for="req in filtered"
        :key="req.id"
        :request="req"
        @edit="openEdit"
        @delete="store.deleteRequest(req.id)"
        @approve="store.approveRequest(req.id)"
        @reject="store.rejectRequest(req.id)"
      />
    </div>

    <!-- Modal -->
    <div class="modal" :class="{ 'modal-open': modalOpen }">
      <div class="modal-box">
        <h3 class="text-2xl font-bold mb-6">{{ isEditing ? 'Edit' : 'New' }} Request</h3>
        <form @submit.prevent="save" class="space-y-5">
          <div>
            <label class="label"><span class="label-text">Employee Name</span></label>
            <input v-model="form.employeeName" class="input input-bordered w-full" />
            <label class="label"
              ><span class="label-text-alt text-error">{{ errors.employeeName }}</span></label
            >
          </div>

          <div>
            <label class="label"><span class="label-text">Leave Type</span></label>
            <select v-model="form.leaveType" class="select select-bordered w-full">
              <option>Annual Leave</option>
              <option>Sick Leave</option>
              <option>Personal Leave</option>
              <option>Maternity/Paternity</option>
              <option>Unpaid Leave</option>
              <option>Other</option>
            </select>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="label"><span class="label-text">Start Date</span></label>
              <input v-model="form.startDate" type="date" class="input input-bordered w-full" />
              <label class="label"
                ><span class="label-text-alt text-error">{{ errors.startDate }}</span></label
              >
            </div>
            <div>
              <label class="label"><span class="label-text">End Date</span></label>
              <input v-model="form.endDate" type="date" class="input input-bordered w-full" />
              <label class="label"
                ><span class="label-text-alt text-error">{{ errors.endDate }}</span></label
              >
            </div>
          </div>

          <p class="text-center text-lg">
            Duration: <strong class="text-primary">{{ duration }} days</strong>
          </p>

          <div class="modal-action">
            <button type="submit" class="btn btn-primary">Save</button>
            <button type="button" @click="modalOpen = false" class="btn">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
