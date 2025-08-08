'use client'

import { useEffect, useState } from 'react'
import { Heading, SimpleGrid, Center, Spinner, Stack, Button } from '@chakra-ui/react'
import ProjectCard from '@/components/ProjectCard'

type Project = {
  title: string
  description: string
  app_link?: string
  repo_link?: string,
  tags: Array<string>
}

export default function ProjectsPage() {
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [tags, setTags] = useState<string[]>([]);

  useEffect(() => {
    fetch('/projects.json')
      .then(res => res.json())
      .then(data => {
        setFilteredProjects(data)
        setProjects(data)
        setLoading(false)
        // Extract unique tags from JSON
        const uniqueTags: string[] = Array.from(
          new Set(data.flatMap((project: Project) => project.tags))
        );
        setTags(uniqueTags);
      })
      .catch(err => {
        console.error('Error loading projects:', err)
        setLoading(false)
      })
  }, [])

  const handleTagClick = (tag: string) => {
    if (selectedTag === tag || tag === "All") {
      // Unselect if clicking same tag again
      setSelectedTag(null);
      setFilteredProjects(projects);
    } else {
      setSelectedTag(tag);
      const filtered = projects.filter(
        (project) =>
          project.tags.includes(tag) ||
          project.description.toLowerCase().includes(tag.toLowerCase())
      );
      setFilteredProjects(filtered);
    }
  };

  return (
    <>
      <Heading size="xl" mb={6}>Projects</Heading>
      {loading ? (
          <Center><Spinner size="lg" /></Center>
        ) : (
          <>
            <Stack direction="row" margin={4} mb={6} wrap="wrap">
              {tags.map((tag) => (
                <Button
                  key={tag}
                  size="sm"
                  colorScheme={selectedTag === tag ? "teal" : "gray"}
                  variant={selectedTag === tag ? "solid" : "outline"}
                  onClick={() => handleTagClick(tag)}
                >
                  {tag}
                </Button>
              ))}
              {selectedTag && (
                <Button size="sm" colorScheme="red" onClick={() => handleTagClick("All")}>
                  Clear Filter
                </Button>
              )}
            </Stack>
            <SimpleGrid columns={3} minChildWidth="sm" gap="30px">
              {filteredProjects.map((project, i) => (
                <ProjectCard key={i} {...project} />
              ))}
          </SimpleGrid>
          </>
        )}
    </>
  )
}