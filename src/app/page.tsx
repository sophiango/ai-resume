'use client'

import { Box } from '@chakra-ui/react'
import ProjectsPage from './projects/page'
import AboutPage from './about/page'
import EducationPage from './education/page'

export default function HomePage() {
  return (
    <>
      <Box id="home" mb={12}>
        <AboutPage />
      </Box>

      <Box id="projects" mb={12}>
        <ProjectsPage />
      </Box>

       <Box id="education" mb={12}>
        <EducationPage />
      </Box>
    </>
  )
}
