/* eslint-disable react-refresh/only-export-components */
import { lazy } from "react"
import { createBrowserRouter } from "react-router-dom"
import RootLayout from "@/components/layout/RootLayout"

const HomePage = lazy(() => import("@/features/home"))
const AboutPage = lazy(() => import("@/features/about"))
const SolutionsPage = lazy(() => import("@/features/solutions"))
const ProductsPage = lazy(() => import("@/features/products"))
const IPhyPage = lazy(() => import("@/features/products/iphy"))
const AflaPredictPage = lazy(() => import("@/features/products/aflapredict"))
const BlogPage = lazy(() => import("@/features/blog"))
const ContactPage = lazy(() => import("@/features/contact"))
const LoginPage = lazy(() => import("@/features/auth/Login"))
const SignupPage = lazy(() => import("@/features/auth/Signup"))

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/about",
        element: <AboutPage />,
      },
      {
        path: "/solutions",
        element: <SolutionsPage />,
      },
      {
        path: "/products",
        element: <ProductsPage />,
      },
      {
        path: "/products/iphy",
        element: <IPhyPage />,
      },
      {
        path: "/products/aflapredict",
        element: <AflaPredictPage />,
      },
      {
        path: "/blog",
        element: <BlogPage />,
      },
      {
        path: "/contact",
        element: <ContactPage />,
      },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
  },
])
