import { createBrowserRouter } from 'react-router-dom'
import Layout from '@/components/Layout'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Business from '@/pages/Business'
import News from '@/pages/News'
import Contact from '@/pages/Contact'
import ElderlyUniversity from '@/pages/University'
import ProfessionalConsulting from '@/pages/Consulting'
import Boxinting from '@/pages/Boxinting'
import Yinxinju from '@/pages/Yixinju'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'about',
        element: <About />
      },
      {
        path: 'business',
        element: <Business />
      },
      {
        path: 'boxinting',
        element: <Boxinting />
      },
      {
        path: 'yinxinju',
        element: <Yinxinju />
      },
      {
        path: 'elderly-university',
        element: <ElderlyUniversity />
      },
      {
        path: 'professional-consulting',
        element: <ProfessionalConsulting />
      },
      {
        path: 'news',
        element: <News />
      },
      {
        path: 'contact',
        element: <Contact />
      }
    ]
  }
])

export default router