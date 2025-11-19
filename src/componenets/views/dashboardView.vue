<script setup lang="ts">
import { useLeaveStore } from '@/stores/leaveStore'
import { RouterLink } from 'vue-router'

const store = useLeaveStore()
</script>

<template>
  <div class="max-w-6xl mx-auto">
    <h1 class="text-4xl font-bold text-center mb-12">Leave Management Dashboard</h1>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      <div class="stat place-items-center bg-base-100 rounded-box shadow">
        <div class="stat-title">Total</div>
        <div class="stat-value text-primary">{{ store.totalRequests }}</div>
      </div>
      <div class="stat place-items-center bg-base-100 rounded-box shadow">
        <div class="stat-title">Pending</div>
        <div class="stat-value text-warning">{{ store.pendingRequests }}</div>
      </div>
      <div class="stat place-items-center bg-base-100 rounded-box shadow">
        <div class="stat-title">Approved</div>
        <div class="stat-value text-success">{{ store.approvedRequests }}</div>
      </div>
      <div class="stat place-items-center bg-base-100 rounded-box shadow">
        <div class="stat-title">Rejected</div>
        <div class="stat-value text-error">{{ store.rejectedRequests }}</div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="stat bg-base-100 rounded-box shadow">
        <div class="stat-title">This Month</div>
        <div class="stat-value">{{ store.requestsThisMonth }}</div>
      </div>
      <div class="stat bg-base-100 rounded-box shadow">
        <div class="stat-title">Most Common</div>
        <div class="stat-value text-secondary">{{ store.mostCommonLeaveType }}</div>
      </div>
      <div class="stat bg-base-100 rounded-box shadow">
        <div class="stat-title">Avg Duration</div>
        <div class="stat-value">{{ store.averageLeaveDuration }} days</div>
      </div>
    </div>

    <div class="text-center mt-12">
      <RouterLink to="/leaves" class="btn btn-primary btn-lg">Manage Requests</RouterLink>
    </div>
  </div>
</template>
