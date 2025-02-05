'use client'

import { MdCancel } from "react-icons/md";
import { useEffect, useState } from "react";
import { Flex, Select, Box, Text, Input, Spinner, Icon, Button } from '@chakra-ui/react';
import { BsFilter } from "react-icons/bs";
import { filterData } from "@/utils/filterData";
import { baseUrl, fetchApi, fetchProperties } from "@/utils/fetchApi";
import NoResultFound from "@/components/NoResultFound";
import SearchFilters from '@/components/SearchFilters'
import { useSearchParams } from 'next/navigation'
import Property from "@/components/Property";
import { PropertyProps, QueryParams } from "@/utils/types";

export default function Search() {

  const [searchFilters, setSearchFilters] = useState<boolean>(false);
  const searchParams = useSearchParams();
  const [properties, setProperties] = useState<PropertyProps['property'][]>([]);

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
    locationExternalIDs: searchParams.get('locationExternalIDs') || undefined,
    categoryExternalID: searchParams.get('categoryExternalID') || undefined,
  };


  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchProperties(query);
        setProperties(data.hits);  // Assuming `hits` contains the array of properties
      } catch (error) {
        console.error('Error fetching properties:', error);
      }
    };

    fetchData();
  }, [query]);  // Add `query` as a dependency so the effect runs when `query` changes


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
      {searchFilters && <NoResultFound />}
      <Text>Properties</Text>
      <Flex flexWrap='wrap'>
        {properties.map((property: PropertyProps['property']) => <Property property={property} key={property.id} />)}
      </Flex>
    </Box>
  );
}