import { useEffect } from 'react'
import PageBanner from '../components/PageBanner'
import Courses from '../components/Courses'

export default function CoursesPage() {
  useEffect(() => {
    document.title = 'Courses | Make Your Future'
  }, [])

  return (
    <>
      <PageBanner
        variant="wave"
        badge="Programs"
        crumb="Courses"
        title="Courses After 12th & Graduation"
        subtitle="Explore undergraduate and postgraduate programs across Medical, Nursing, Engineering, Management, Pharmacy, and more — with expert admission guidance."
      />
      <Courses standalone />
    </>
  )
}
