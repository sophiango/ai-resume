'use client'

import { Heading, Text, Stack, Link, Flex } from "@chakra-ui/react";
import { FaLinkedin, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

type Project = {
  title: string
  description: string
  link: string
}

export default function AboutPage() {
  return (
    <>
        <Heading as="h1" size="2xl" mb={4}>Hi, I'm Sophia Ngo 👋</Heading>
        <Text fontSize="lg">
            Backend Software Engineer with 9+ years at Apple building scalable distributed systems, production automation platforms, and infrastructure tools. Expertise in microservices architecture, API design, system orchestration, and database optimization. Track record of architecting platforms that reduce deployment times by 85%, delivering automation tools that eliminate manual workflows, and accelerating engineering productivity across multiple teams.
        </Text>
        <Stack style={{ margin: "10px" }}>
        <Flex align="center">
          <FaLinkedin style={{ marginRight: "8px" }} />
          <Link href="https://www.linkedin.com/in/sophia-ngo/">
            linkedin.com/in/sophia-ngo/
          </Link>
        </Flex>
        <Flex align="center">
          <FaEnvelope style={{ marginRight: "8px" }} />
          <Link href="mailto:sophia_ngo@apple.com">
            sophia_ngo@apple.com
          </Link>
        </Flex>
      </Stack>
    </>
  )
}