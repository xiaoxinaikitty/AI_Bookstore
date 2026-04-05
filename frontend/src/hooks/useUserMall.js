import { useContext } from 'react'
import { UserMallContext } from '@/app/providers/user-mall-context'

function useUserMall() {
  const context = useContext(UserMallContext)

  if (!context) {
    throw new Error('useUserMall must be used within UserMallProvider')
  }

  return context
}

export default useUserMall
