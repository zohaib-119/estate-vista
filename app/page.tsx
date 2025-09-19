'use client'

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Flex, Box, Text, Button, Spinner } from '@chakra-ui/react';

import ForRentImage from '@/assets/images/rent-cover.webp';
import ForSaleImage from '@/assets/images/house.jpg';

import { baseUrl, fetchApi } from '@/utils/fetchApi';
import Property from '@/components/Property';
import { BannerProps, PropertyProps } from '@/utils/types';

const Banner: React.FC<BannerProps> = ({
  purpose,
  title1,
  title2,
  desc1,
  desc2,
  buttonText,
  linkName,
  imageUrl
}) => (
  <Flex flexWrap="wrap" justifyContent="center" alignItems="center" m="4">
    <Image src={imageUrl} width={500} height={300} alt="Property" className="max-h-64 rounded-lg" />
    <Box p="5" maxW="500px">
      <Text color="gray.500" fontSize="sm" fontWeight="medium">{purpose}</Text>
      <Text fontSize="3xl" fontWeight="bold">
        {title1}<br />{title2}
      </Text>
      <Text fontSize="lg" py="3" color="gray.700">
        {desc1}<br />{desc2}
      </Text>
      <Button fontSize="xl" bg="blue.600" p="2" color="white">
        <Link href={linkName}>{buttonText}</Link>
      </Button>
    </Box>
  </Flex>
);

export default function Home() {
  const [propertyForRent, setPropertyForRent] = useState<PropertyProps["property"][]>([]);
  const [propertyForSale, setPropertyForSale] = useState<PropertyProps["property"][]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const rentData = await fetchApi(`${baseUrl}/properties/list?locationExternalIDs=5002&purpose=for-rent&hitsPerPage=6`);
        const saleData = await fetchApi(`${baseUrl}/properties/list?locationExternalIDs=5002&purpose=for-sale&hitsPerPage=6`);
        setPropertyForRent(rentData?.hits || []);
        setPropertyForSale(saleData?.hits || []);
      } catch (error) {
        console.error("Failed to fetch properties:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  if (loading) {
    return (
      <Flex justify="center" align="center" h="80vh">
        <Spinner size="xl" color="blue.500" />
      </Flex>
    );
  }

  return (
    <Box>
      <Banner
        purpose='RENT A HOME'
        title1='Rental Homes for'
        title2='Everyone'
        desc1=' Explore from Apartments, builder floors, villas'
        desc2='and more'
        buttonText='Explore Renting'
        linkName='/search?purpose=for-rent'
        imageUrl={ForRentImage}
      />
      <Flex flexWrap='wrap' justify='center' gap={5} padding={5}>
        {propertyForRent.length > 0 ? (
          propertyForRent.map((property) => <Property property={property} key={property.id} />)
        ) : (
          <Text>No properties found for rent</Text>
        )}
      </Flex>
      <Banner
        purpose='BUY A HOME'
        title1='Find, Buy & Own Your'
        title2='Dream Home'
        desc1=' Explore from Apartments, builder floors, villas'
        desc2='and more'
        buttonText='Explore Buying'
        linkName='/search?purpose=for-sale'
        imageUrl={ForSaleImage}
      />
      <Flex flexWrap='wrap' justify='center' gap={5} padding={5}>
        {propertyForSale.length > 0 ? (
          propertyForSale.map((property) => <Property property={property} key={property.id} />)
        ) : (
          <Text>No properties found for sale</Text>
        )}
      </Flex>
    </Box>
  );
}
