import { Box, Flex, Heading, Spacer, Button, Highlight } from "@chakra-ui/react";
import {
  MenuContent,
  MenuItem,
  MenuRoot,
  MenuTrigger,
} from "@/components/ui/menu";
import { IoMenu } from "react-icons/io5";
import { IoHome } from "react-icons/io5";
import { IoSearch } from "react-icons/io5";
import { MdOutlineAttachMoney } from "react-icons/md";
import { MdOutlineBedroomParent } from "react-icons/md";
import Link from "next/link";

export default function Header() {
  return (
    <Box as="header" bg="white" borderBottomWidth={1} borderColor='gray.100' color="blue.600" px={6} py={4}>
      <Flex align="center">
        <Link href="/" passHref>
          <Heading fontSize="3xl" fontWeight='bold' letterSpacing="tight">
            <Highlight query="Vista" styles={{ color: "teal.600" }}>
              EstateVista
            </Highlight>
          </Heading>
        </Link>
        <Spacer />
        <MenuRoot>
          <MenuTrigger asChild>
            <Button variant="outline">
              <IoMenu/>
            </Button>
          </MenuTrigger>
          <MenuContent>
            <Link href="/" passHref>
              <MenuItem value="home">
                <IoHome color={'blue'}/> Home
              </MenuItem>
            </Link>
            <Link href="/search" passHref>
              <MenuItem value="search">
                <IoSearch color={'blue'}/> Search
              </MenuItem>
            </Link>
            <Link href="/search?purpose=for-sale" passHref>
              <MenuItem value="for-sale">
                <MdOutlineAttachMoney  color={'blue'}/> For Sale
              </MenuItem>
            </Link>
            <Link href="/search?purpose=for-rent" passHref>
              <MenuItem value="for-rent">
                <MdOutlineBedroomParent  color={'blue'}/> For Rent
              </MenuItem>
            </Link>
          </MenuContent>
        </MenuRoot>
      </Flex>
    </Box>
  );
}
