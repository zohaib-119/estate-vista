import { StaticImageData } from 'next/image'

export type FilterItem = {
    label: string;
    value: string | undefined;
};

export type FilterCategory = {
    items: FilterItem[];
    placeholder: string;
    queryName: string;
};

export type QueryParams = {
    purpose?: string;
    rentFrequency?: string;
    categoryExternalID?: string;
    minPrice?: string;
    maxPrice?: string;
    areaMax?: string;
    roomsMin?: string;
    bathsMin?: string;
    sort?: string;
    locationExternalIDs?: string;
    hitsPerPage: string,
    page: string,
};

export type PropertyProps = {
    property: {
        id: string;
        title: string;
        coverPhoto?: { url: string; title?: string };
        isVerified: boolean;
        rooms: number;
        baths: number;
        area: number;
        price: number;
        rentFrequency?: string;
        agency?: { logo?: { url: string } };
        externalID: string;
    };
};

export interface BannerProps {
    purpose: string;
    title1: string;
    title2: string;
    desc1: string;
    desc2: string;
    buttonText: string;
    linkName: string;
    imageUrl: StaticImageData;
}

export type PaginationProps = {
    count: number,
    pageSize: number,
    defaultPage: number,
}

export type FilterOptions = Record<string, string>;