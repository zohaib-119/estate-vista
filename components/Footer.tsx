import { Box, Text } from "@chakra-ui/react";

export default function Footer() {
  return (
    <Box as="footer" bg="gray.100" color="black" textAlign="center" py={4}>
      <Text>&copy; {new Date().getFullYear()} EstateVista. All rights reserved.</Text>
    </Box>
  );
}
