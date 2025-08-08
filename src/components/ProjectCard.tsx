'use client'

import { Box, Heading, Text, Link } from '@chakra-ui/react'

type Props = {
  title: string
  description: string
  repo_link?: string
  app_link?: string
}

export default function ProjectCard({ title, description, repo_link, app_link }: Props) {
  return (
      <Link href={app_link} _hover={{ textDecoration: 'none' }}>
        <Box bg="white" p={5} rounded="md" shadow="sm" minHeight={"250px"} _hover={{ shadow: 'md' }}>
          <Heading color="gray.600" size="md" mb={2}>{title}</Heading>
          <Text color="gray.600">{description}</Text>
          {(repo_link !== "" && repo_link !== undefined) && <Text color="blue.600">{repo_link}</Text>}
        </Box>
      </Link>
  )
}