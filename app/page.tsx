import Link from 'next/link';
import Image, { StaticImageData } from 'next/image';
import { Flex, Box, Text, Button } from '@chakra-ui/react';

import ForRentImage from '@/assets/images/rent-cover.webp'
import ForSaleImage from '@/assets/images/house.jpg'

import { baseUrl, fetchApi } from '@/utils/fetchApi';
import Property from '@/components/Property';

interface BannerProps {
  purpose: string;
  title1: string;
  title2: string;
  desc1: string;
  desc2: string;
  buttonText: string;
  linkName: string;
  imageUrl: StaticImageData;
}

export const Banner: React.FC<BannerProps> = ({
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
    <Image src={imageUrl} width={500} height={300} alt="Property for sale" className="max-h-64" />
    <Box p="5">
      <Text color="gray.500" fontSize="sm" fontWeight="medium">{purpose}</Text>
      <Text fontSize="3xl" fontWeight="bold">
        {title1}<br />{title2}
      </Text>
      <Text fontSize="lg" paddingTop="3" paddingBottom="3" color="gray.700">
        {desc1}<br />{desc2}
      </Text>
      <Button fontSize="xl" bg="blue.600" p="2" color="white">
        <Link href={linkName}>{buttonText}</Link>
      </Button>
    </Box>
  </Flex>
);

export default async function Home({ propertiesForRent, propertiesForSale}) {

  const propertyForSale = await fetchApi(`${baseUrl}/properties/list?locationExternalIDs=5002&purpose=for-sale&hitsPerPage=6`);
  const propertyForRent = await fetchApi(`${baseUrl}/properties/list?locationExternalIDs=5002&purpose=for-rent&hitsPerPage=6`);
 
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
      <Flex flexWrap='wrap'>
        {propertyForRent?.hits.map((property) => <Property property={property} key={property.id} />)}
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
      <Flex flexWrap='wrap'>
      {propertyForSale?.hits.map((property) => <Property property={property} key={property.id} />)}
    </Flex>
    </Box>
  );
}