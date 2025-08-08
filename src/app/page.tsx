'use client'

import { Box } from '@chakra-ui/react'
import ProjectsPage from './projects/page'
import AboutPage from './about/page'
import EducationPage from './education/page'
import Bot from '@/components/Bot'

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

      <Box position={"fixed"} bottom={0} right={0} padding={"20px"}>
        <Bot/>
      </Box>
    </>
  )
}
