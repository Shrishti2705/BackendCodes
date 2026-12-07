import {createBrowserRouter} from 'react-router'
import register from '../modules/register'
import profile from '../modules/profile'

const router=createBrowserRouter([
    {
        path:"/register",
        element:<register/>
    },
    {
        path:"/profile",
        element:<profile/>
    }
])
export default router