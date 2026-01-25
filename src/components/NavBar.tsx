'use client'

import { Box, Flex, Link } from '@chakra-ui/react'

export default function NavBar() {
  return (
    <Box as="nav" bg="white" shadow="md" py={3} px={6} mb={6} position="sticky" top="0" zIndex="1000">
      <Flex gap={6}>
        <Link href="#home">Home</Link>
        <Link href="#projects">Projects</Link>
        <Link href="#education">Education</Link>
      </Flex>
    </Box>
  )
}