import { Box, Image, Text, Flex, Avatar } from "@chakra-ui/react";
import millify from "millify";
import { FaBed, FaBath } from "react-icons/fa";
import { BsGridFill } from "react-icons/bs";
import { GoVerified } from "react-icons/go";

// Define TypeScript types for property prop
type PropertyProps = {
    property: {
        title: string;
        coverPhoto?: { url: string; title?: string };
        isVerified: boolean;
        rooms: number;
        baths: number;
        area: number;
        price: number;
        rentFrequency?: string;
        agency?: { logo?: { url: string } };
    };
};

// Property Component with Type Safety
export default function Property ({ property }: PropertyProps) {
    return (
        <Box maxW="sm" borderWidth="1px">
            {/* Image */}
            <Box>
                <Image
                    src={property.coverPhoto?.url}
                    alt={property.coverPhoto?.title || "Property Image"}
                    width={400}
                    height={260}
                />
            </Box>

            {/* Property Info */}
            <Box p="4" spaceY="2">
                <Flex paddingTop="2" alignItems="center" justifyContent="space-between">
                    <Flex alignItems="center">
                        <Box paddingRight="3" color="green.400">
                            {property.isVerified && <GoVerified />}
                        </Box>
                        <Text fontWeight="bold" fontSize="lg">
                            AED {property.price}
                            {property.rentFrequency && `/${property.rentFrequency}`}
                        </Text>
                    </Flex>
                    <Box>
                        <Avatar.Root shape="full" size="sm">
                            <Avatar.Fallback name="Random User" />
                            <Avatar.Image src={property.agency?.logo?.url} />
                        </Avatar.Root>
                    </Box>
                </Flex>

                {/* Icons Section */}
                <Flex alignItems="center" p="1" justifyContent="space-between" w="250px" color="blue.400">
                    {property.rooms} <FaBed /> | {property.baths} <FaBath /> | {millify(property.area)} sqft <BsGridFill />
                </Flex>

                {/* Title */}
                <Text fontSize="lg">
                    {property.title.length > 37 ? property.title.substring(0, 34) + "..." : property.title}
                </Text>
            </Box>
        </Box>
    );
};
