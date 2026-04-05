import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout'
import AuthLayout from '@/components/layout/AuthLayout'
import UserLayout from '@/components/layout/UserLayout'
import useAuth from '@/hooks/useAuth'
import { adminRoutes, fallbackRoute, publicRoutes, userRoutes } from '@/router/routes'

function RedirectByRole() {
  const { session } = useAuth()

  if (session.role === 'admin') {
    return <Navigate to="/admin" replace />
  }

  if (session.role === 'user') {
    return <Navigate to="/user" replace />
  }

  return <Navigate to="/login" replace />
}

function RequireRole({ role }) {
  const { session } = useAuth()

  if (!session.role) {
    return <Navigate to="/login" replace />
  }

  if (session.role !== role) {
    return <Navigate to={session.role === 'admin' ? '/admin' : '/user'} replace />
  }

  return <Outlet />
}

function AppRouter() {
  const NotFoundComponent = fallbackRoute.component

  return (
    <Routes>
      <Route path="/" element={<RedirectByRole />} />

      {publicRoutes.map((route) => {
        const Component = route.component

        return (
          <Route
            key={route.path}
            path={route.path}
            element={
              <AuthLayout title={route.title}>
                <Component />
              </AuthLayout>
            }
          />
        )
      })}

      <Route element={<RequireRole role="admin" />}>
        <Route path="/admin" element={<AdminLayout />}>
          {adminRoutes.map((route) => {
            const Component = route.component

            if (route.path === '/admin') {
              return <Route key={route.path} index element={<Component />} />
            }

            return (
              <Route
                key={route.path}
                path={route.path.replace('/admin/', '')}
                element={<Component />}
              />
            )
          })}
        </Route>
      </Route>

      <Route element={<RequireRole role="user" />}>
        <Route path="/user" element={<UserLayout />}>
          {userRoutes.map((route) => {
            const Component = route.component

            if (route.path === '/user') {
              return <Route key={route.path} index element={<Component />} />
            }

            return (
              <Route
                key={route.path}
                path={route.path.replace('/user/', '')}
                element={<Component />}
              />
            )
          })}
        </Route>
      </Route>

      <Route
        path={fallbackRoute.path}
        element={
          <AuthLayout title={fallbackRoute.title}>
            <NotFoundComponent />
          </AuthLayout>
        }
      />

      <Route path="*" element={<Navigate to={fallbackRoute.path} replace />} />
    </Routes>
  )
}

export default AppRouter
