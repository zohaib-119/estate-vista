import axios from 'axios';
import { buildQueryString } from './filterData';
import { QueryParams } from './types';

export const baseUrl: string = 'https://bayut.p.rapidapi.com';

export const fetchApi = async (url: string): Promise<any> => {
    const { data } = await axios.get(url, {
        headers: {
            'x-rapidapi-host': 'bayut.p.rapidapi.com',
            'x-rapidapi-key': process.env.NEXT_PUBLIC_RAPID_API_KEY as string,
        },
    });

    return data;
}

export const fetchProperties = async (query: QueryParams) => {
    const queryString = buildQueryString(query);
    const data = await fetchApi(`${baseUrl}/properties/list?${queryString}`);
    return data;
};

export const fetchPropertyDetail = async (id: string) => {
    const data = await fetchApi(`${baseUrl}/properties/detail?externalID=${id}`);
    return data;
}