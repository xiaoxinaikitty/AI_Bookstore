import { BrowserRouter } from 'react-router-dom'
import AuthProvider from '@/app/providers/AuthProvider'
import UserMallProvider from '@/app/providers/UserMallProvider'

function AppProvider({ children }) {
  return (
    <BrowserRouter>
      <AuthProvider>
        <UserMallProvider>{children}</UserMallProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default AppProvider
