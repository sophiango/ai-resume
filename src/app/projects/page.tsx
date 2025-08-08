'use client'

import { useEffect, useState } from 'react'
import { Heading, SimpleGrid, Center, Spinner } from '@chakra-ui/react'
import ProjectCard from '@/components/ProjectCard'

type Project = {
  title: string
  description: string
  app_link?: string
  repo_link?: string
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/projects.json')
      .then(res => res.json())
      .then(data => {
        setProjects(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error loading projects:', err)
        setLoading(false)
      })
  }, [])

  return (
    <>
      <Heading size="xl" mb={6}>Projects</Heading>
      {loading ? (
          <Center><Spinner size="lg" /></Center>
        ) : (
          <SimpleGrid columns={3} gap="30px">
            {projects.map((project, i) => (
              <ProjectCard key={i} {...project} />
            ))}
          </SimpleGrid>
        )}
    </>
  )
}