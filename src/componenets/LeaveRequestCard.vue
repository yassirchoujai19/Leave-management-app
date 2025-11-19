<script setup lang="ts">
import type { LeaveRequest } from '@/types'
import { calculateLeaveDuration } from '@/composables/useDtaeUtils'

defineProps<{
  request: LeaveRequest
}>()

const emit = defineEmits(['edit', 'delete', 'approve', 'reject'])
</script>

<template>
  <div class="card bg-base-100 shadow-xl hover:shadow-2xl transition-all">
    <div class="card-body">
      <h2 class="card-title">{{ request.employeeName }}</h2>
      <p class="opacity-75">{{ request.leaveType }}</p>

      <div class="mt-3 text-sm">
        <p>{{ request.startDate }} → {{ request.endDate }}</p>
        <p>
          Duration:
          <strong>{{ calculateLeaveDuration(request.startDate, request.endDate) }} days</strong>
        </p>
      </div>

      <div class="card-actions justify-between items-center mt-6">
        <div
          class="badge badge-lg"
          :class="{
            'badge-warning': request.status === 'pending',
            'badge-success': request.status === 'approved',
            'badge-error': request.status === 'rejected',
          }"
        >
          {{ request.status.toUpperCase() }}
        </div>

        <div class="flex gap-2 flex-wrap">
          <button @click="emit('edit', request)" class="btn btn-sm btn-outline">Edit</button>
          <button @click="emit('delete')" class="btn btn-sm btn-ghost">Delete</button>
          <template v-if="request.status === 'pending'">
            <button @click="emit('approve')" class="btn btn-sm btn-success">Approve</button>
            <button @click="emit('reject')" class="btn btn-sm btn-error">Reject</button>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>
