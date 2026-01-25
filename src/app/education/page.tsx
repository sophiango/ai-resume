import { Box, Heading, VStack, Text } from "@chakra-ui/react";

export default function Education() {
  return (
    <Box id="education" py={10}>
      <Heading mb={4}>Education</Heading>
      <VStack align="start" style={{ margin: "10px" }}>
        <Box>
          <Text fontWeight="bold">M.S. in Software Engineering</Text>
          <Text>San Jose State University — 2015</Text>
        </Box>
        <Box>
          <Text fontWeight="bold">B.A. in Psychology</Text>
          <Text>Roger Williams University — 2012</Text>
        </Box>
      </VStack>
    </Box>
  );
}