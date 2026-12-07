import React from 'react'
import router from './app.route'
import { RouterProvider } from 'react-router'
import {AuthProvider} from '../modules/contextAPI'
const App = () => {
  return (
    <AuthProvider>
 <RouterProvider router={router}/>
    </AuthProvider>
  
  )
}

export default App