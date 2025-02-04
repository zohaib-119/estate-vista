import { Box, Flex, Heading, Spacer, Button } from "@chakra-ui/react";

export default function Header() {
  return (
    <Box as="header" bg="blue.600" color="white" px={6} py={4}>
      <Flex align="center">
        <Heading size="lg">EstateVista</Heading>
        <Spacer />
        <Button colorScheme="teal" variant="solid">
          Contact Us
        </Button>
      </Flex>
    </Box>
  );
}
