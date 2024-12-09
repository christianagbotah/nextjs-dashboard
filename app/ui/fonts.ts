import { Inter, Jaro, Lusitana } from 'next/font/google';


export const inter = Inter({subsets: ['latin'], weight: ['400'], style: 'italic'});
export const jaro = Jaro({subsets: ['latin'], weight: '400'});
export const lusitana = Lusitana({
    subsets: ['latin'],
    weight: '400'
});