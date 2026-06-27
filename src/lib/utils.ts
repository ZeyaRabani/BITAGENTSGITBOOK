import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Metadata } from 'next';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function constructMetadata({
    title = 'BITAGENTS',
    description = 'Natural-language crypto automation on Solana',
    // image = '/assets/thumbnails/thumbnail.png',
    icons = '/logo/bit-agents-logo.png',
    noIndex = false
}: {
    title?: string
    description?: string
    image?: string
    icons?: string
    noIndex?: boolean
} = {}): Metadata {
    return {
        title,
        description,
        openGraph: {
            title,
            description,
            // images: [
            //   {
            //     url: image
            //   }
            // ]
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            // images: [image],
            creator: '@BitAgentsApp'
        },
        icons,
        metadataBase: new URL('https://www.bitagents.app'),
        ...(noIndex && {
            robots: {
                index: false,
                follow: false
            }
        })
    }
}