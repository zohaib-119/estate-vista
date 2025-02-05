'use client'

import { useEffect, useState } from "react";
import { Flex, Box, Text, Icon, } from '@chakra-ui/react';
import { BsFilter } from "react-icons/bs";
import { fetchProperties } from "@/utils/fetchApi";
import NoResultFound from "@/components/NoResultFound";
import SearchFilters from '@/components/SearchFilters'
import { useSearchParams } from 'next/navigation'
import Property from "@/components/Property";
import { PropertyProps, QueryParams } from "@/utils/types";
import Pagination from "@/components/Pagination";

export default function Search() {

  const [searchFilters, setSearchFilters] = useState<boolean>(false);
  const searchParams = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [propertyCount, setPropertyCount] = useState(0);
  const [propertiesPerPage, setPropertiesPerPage] = useState(0);
  const [pageNumber, setPageNumber] = useState(1)

  // Get the query parameters from the URL
  const query: QueryParams = {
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
  };


  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchProperties(query);
        setProperties(data.hits);
        setPropertyCount(parseInt(data.nbHits));
        setPropertiesPerPage(parseInt(query.hitsPerPage));
        setPageNumber(parseInt(query.page));
      } catch (error) {
        console.error('Error fetching properties:', error);
      }
    };

    fetchData();
  }, []);  // Add `query` as a dependency so the effect runs when `query` changes


  return (
    <Box>
      <Flex
        onClick={() => setSearchFilters(!searchFilters)}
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
      <Text>Properties</Text>
      <Flex flexWrap='wrap'>
        {properties && properties.map((property: PropertyProps['property']) => <Property property={property} key={property.id} />)}
      </Flex>
      {properties && properties.length === 0 && <NoResultFound/> }
      <Pagination
        count={propertyCount}
        pageSize={propertiesPerPage}
        defaultPage={pageNumber}
      />
    </Box>
    
  );
}