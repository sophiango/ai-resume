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
        <Heading as="h1" size="2xl" mb={4}>Hi, I’m Sophia Ngo 👋</Heading>
        <Text fontSize="lg">
            I’m a software engineer and a mother, currently diving into AI by building small, useful tools. My portfolio highlights projects and experiments I've created while learning hands-on.
        </Text>
        <Stack style={{ margin: "10px" }}>
        <Flex align="center">
          <FaLinkedin style={{ marginRight: "8px" }} />
          <Link href="https://www.linkedin.com/in/sophia-ngo/">
            linkedin.com/in/sophia-ngo/
          </Link>
        </Flex>
        <Flex align="center">
          <FaPhoneAlt style={{ marginRight: "8px" }} />
          <Text>+1 (408) 680-1589</Text>
        </Flex>
        <Flex align="center">
          <FaEnvelope style={{ marginRight: "8px" }} />
          <Link href="mailto:ngo_sophia@icloud.com">
            ngo_sophia@icloud.com
          </Link>
        </Flex>
      </Stack>
    </>
  )
}