'use client'

import { useEffect, useState } from "react";
import { Flex, Box, Text, Icon, } from '@chakra-ui/react';
import { BsFilter } from "react-icons/bs";
import { fetchProperties } from "@/utils/fetchApi";
import NoResultFound from "@/components/NoResultFound";
import SearchFilters from '@/components/SearchFilters'
import { useSearchParams, useRouter } from 'next/navigation'
import Property from "@/components/Property";
import { PropertyProps, QueryParams } from "@/utils/types";
import Pagination from "@/components/Pagination";

export default function Search() {
  const [searchFilters, setSearchFilters] = useState<boolean>(false);
  const searchParams = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [propertyCount, setPropertyCount] = useState(0);
  const [propertiesPerPage, setPropertiesPerPage] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [query, setQuery] = useState<QueryParams>(() => ({
    purpose: searchParams.get('purpose') || undefined,
    rentFrequency: searchParams.get('rentFrequency') || undefined,
    minPrice: searchParams.get('minPrice') || undefined,
    maxPrice: searchParams.get('maxPrice') || undefined,
    roomsMin: searchParams.get('roomsMin') || undefined,
    bathsMin: searchParams.get('bathsMin') || undefined,
    sort: searchParams.get('sort') || undefined,
    areaMax: searchParams.get('areaMax') || undefined,
    locationExternalIDs: searchParams.get('locationExternalIDs') || '5002',
    categoryExternalID: searchParams.get('categoryExternalID') || undefined,
    hitsPerPage: '9',
    page: searchParams.get('page') || '1',
  }));
  const router = useRouter();

  useEffect(() => {
    const searchQuery: QueryParams = {
      purpose: searchParams.get('purpose') || undefined,
      rentFrequency: searchParams.get('rentFrequency') || undefined,
      minPrice: searchParams.get('minPrice') || undefined,
      maxPrice: searchParams.get('maxPrice') || undefined,
      roomsMin: searchParams.get('roomsMin') || undefined,
      bathsMin: searchParams.get('bathsMin') || undefined,
      sort: searchParams.get('sort') || undefined,
      areaMax: searchParams.get('areaMax') || undefined,
      locationExternalIDs: searchParams.get('locationExternalIDs') || '5002',
      categoryExternalID: searchParams.get('categoryExternalID') || undefined,
      hitsPerPage: '9',
      page: searchParams.get('page') || '1',
    }
    setQuery(searchQuery);
  }, [searchParams])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchProperties(query);
        setProperties(data.hits);
        setPropertyCount(() => (parseInt(data.nbPages) * parseInt(data.hitsPerPage)));
        setPropertiesPerPage(parseInt(data.hitsPerPage));
        setPageNumber(parseInt(query.page));
      } catch (error) {
        console.log('Error fetching properties:', error);
      }
    };

    fetchData();
  }, [query]);


  return (
    <Box>
      <Flex
        onClick={() => {
          setSearchFilters(prev => !prev);
          router.push('/search');
        }
        }
        cursor='pointer'
        bg='gray.100'
        borderBottom='1px'
        borderColor='gray.200'
        color='blue.600'
        p='2'
        fontWeight='bold'
        fontSize='lg'
        justifyContent='center'
        alignItems='center'
      >
        <Text>Search Property By Filters</Text>
        <Icon paddingLeft='2' w='7' as={BsFilter} />
      </Flex>
      {searchFilters && <SearchFilters />}
      <Text fontSize={30} fontWeight='bold' padding={5}>Properties</Text>
      <Flex flexWrap='wrap' justify='center' gap={5} padding={5}>
        {properties && properties.map((property: PropertyProps['property']) => <Property property={property} key={property.id} />)}
      </Flex>
      {properties && properties.length === 0 && <NoResultFound />}
      {properties && properties.length > 0 && <Flex justify='center'>
        <Pagination
          count={propertyCount}
          pageSize={propertiesPerPage}
          defaultPage={pageNumber}
        />
      </Flex>}
    </Box>

  );
}