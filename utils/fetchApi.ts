import axios from 'axios';

export const baseUrl: string = 'https://bayut.p.rapidapi.com';

export const fetchApi = async (url: string): Promise<any> => {
    console.log(process.env.NEXT_PUBLIC_RAPID_API_KEY);

    // const { data } = await axios.get(url, {
    //     headers: {
    //         'x-rapidapi-host': 'bayut.p.rapidapi.com',
    //         'x-rapidapi-key': process.env.NEXT_PUBLIC_RAPID_API_KEY as string,
    //     },
    // });

    return null;
}