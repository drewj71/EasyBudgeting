import { createRootRoute, createRoute, createRouter, RouterProvider, Outlet } from '@tanstack/react-router'
import { LoginForm } from '../components/LoginForm'
import { RegisterForm } from '../components/RegisterForm'
import { Dashboard } from '../components/Dashboard'
import { useAuth } from '../hooks/useAuth'

// Define child routes first
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LoginForm,
})

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/register',
  component: RegisterForm,
})

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: () => {
    const { token } = useAuth()
    if (!token) {
      window.location.href = '/'
      return null
    }
    return <Dashboard />
  },
})

// Root route with children
const rootRoute = createRootRoute({
  component: () => <Outlet />,
})

// Build the route tree
const routeTree = rootRoute.addChildren([indexRoute, registerRoute, dashboardRoute])

// Create router with the complete route tree
export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
})

// Type declaration for better TypeScript support
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

// AppRouter component
export const AppRouter: React.FC = () => <RouterProvider router={router} />