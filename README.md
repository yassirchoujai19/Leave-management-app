# LeaveFlow — Employee Leave Management System

**A modern, beautiful, and blazing-fast leave request app**  
Built entirely with **Bun + Vue 3 + Pinia + DaisyUI**

![LeaveFlow Preview]([https://raw.githubusercontent.com/nextrieb/bun-vue-leave-management/main/preview.png](https://leave-management-app-sooty.vercel.app/))

> Fully functional HR mini-app • Dark/Light mode • Real-time dashboard • Persistent storage • Zero npm

Live Demo → https://bun-vue-leave-management.vercel.app (coming soon if deployed)

## Features

| Feature                                          | Status      |
| ------------------------------------------------ | ----------- |
| Create / Edit / Delete Requests                  | Done        |
| Approve / Reject Workflow                        | Done        |
| Search by employee name                          | Done        |
| Filter by status (Pending • Approved • Rejected) | Done        |
| Auto-calculated leave duration                   | Done        |
| Dashboard with live stats                        | Done        |
| This month's requests count                      | Done        |
| Most common leave type                           | Done        |
| Average leave duration                           | Done        |
| Dark / Light theme toggle                        | in progress |
| 100% persistent (localStorage)                   | Done        |
| Mobile-responsive design                         | Done        |
| Built & runs with **Bun only**                   | Done        |

## Tech Stack

- **Runtime** — [Bun](https://bun.sh) (fast all-in-one toolkit)
- **Framework** — Vue 3 + Composition API + `<script setup>`
- **State Management** — Pinia + `pinia-plugin-persistedstate`
- **Routing** — Vue Router 4
- **Styling** — Tailwind CSS + DaisyUI (beautiful components out of the box)
- **No Node.js • No npm • No Vite • No Webpack**

## Quick Start (under 10 seconds)

```bash
git clone https://github.com/nextrieb/bun-vue-leave-management.git
cd bun-vue-leave-management
bun install
bun dev
```
