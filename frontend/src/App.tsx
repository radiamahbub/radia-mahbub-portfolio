
import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

import Layout from '@/components/layout/Layout'
import HomePage from '@/pages/HomePage'


const NotFound = lazy(() => import('@/pages/NotFound'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const SkillsPage = lazy(() => import('@/pages/SkillsPage'))
const ProjectsPage = lazy(() => import('@/pages/ProjectsPage'))
const ProjectDetailPage = lazy(() => import('@/pages/ProjectDetailPage'))
const ExperiencePage = lazy(() => import('@/pages/ExperiencePage'))
const EducationPage = lazy(() => import('@/pages/EducationPage'))
const ResumePage = lazy(() => import('@/pages/ResumePage'))
const GalleryPage = lazy(() => import('@/pages/GalleryPage'))
const BlogPage = lazy(() => import('@/pages/BlogPage'))
const BlogPostPage = lazy(() => import('@/pages/BlogPostPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))


function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="flex items-center gap-3 text-sm text-muted">
        <span className="h-2 w-2 animate-pulse rounded-full bg-brass" />
        Loading page...
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />

          <Route path="/about" element={<AboutPage />} />

          <Route path="/skills" element={<SkillsPage />} />

          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />

          <Route path="/experience" element={<ExperiencePage />} />

          <Route path="/education" element={<EducationPage />} />

          <Route path="/resume" element={<ResumePage />} />

          <Route path="/gallery" element={<GalleryPage />} />

          <Route path="/blog" element={<BlogPage />} />

          <Route path="/blog/:slug" element={<BlogPostPage />} />

          <Route path="/contact" element={<ContactPage />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
