
export default defineNuxtRouteMiddleware((to) => {
  const { isAuthenticated } = useAuth()
  const isPublic = to.meta.auth === false

  if (!isAuthenticated.value && !isPublic) {
    const redirect = to.fullPath === '/' ? undefined : to.fullPath
    return navigateTo({ path: '/login', query: redirect ? { redirect } : undefined })
  }

  if (isAuthenticated.value && to.path === '/login') {
    return navigateTo(DEFAULT_HOME)
  }
})
