import { createRouter, createWebHistory } from 'vue-router'
import PublicLayout from '@/layouts/PublicLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => PublicLayout,
      children: [
        { path: '', component: () => import('@/pages/Home.vue') },
        { path: 'gallery', component: () => import('@/pages/Gallery.vue') },
        { path: 'services', component: () => import('@/pages/Services.vue') },
        { path: 'about', component: () => import('@/pages/About.vue') },
        { path: 'contact', component: () => import('@/pages/Contact.vue') },
      ],
    },
    // router example
    {
      path: '/gallery/:id',
      component: () => import('@/pages/PrivateAlbum.vue'),
    },
    {
      path: '/gallery/public/:id',
      component: () => import('@/pages/PublicAlbum.vue'),
    },
    {
      path: '/highlight',
      component: () => import('@/pages/Highlight.vue'),
    },
    {
      path: '/admin/login',
      component: () => import('@/pages/admin/AdminLogin.vue'),
    },
    {
      path: '/admin/albums',
      component: () => import('@/pages/admin/Albums.vue'),
    },
    {
      path: '/admin/bookings',
      name: 'admin-bookings',
      component: () => import('@/pages/admin/Bookings.vue'),
    },
    {
      path: '/admin/highlights',
      component: () => import('@/pages/admin/Highlights.vue'),
    },
    {
      path: '/admin/highlights/collection',
      component: () => import('@/pages/admin/HighlightCollection.vue')
    },
    {
      path: '/admin/albums/:id',
      name: 'admin-album-photos',
      component: () => import('@/pages/admin/AlbumPhotos.vue')
    },
    {
      path: '/admin',
      component: () => import('@/pages/admin/Dashboard.vue'),
    },
    {
      path: '/PrivacyPolicy',
      component: () => import('@/pages/PrivacyPolicy.vue')
    },
    {
      path: '/terms',
      component: () => import('@/pages/TermsAndConditions.vue')
    },
    {
      path: '/gallery/private/:id',
      component: () => import('@/pages/PrivateAlbum.vue')
    }
  ],
})

export default router
