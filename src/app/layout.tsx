import type { Metadata } from 'next';
import NextTopLoader from 'nextjs-toploader';
import './globals.css';

export const metadata: Metadata = {
    title: 'Skyline Properties | Premium Real Estate in Kolkata',
    description: 'Buy, sell or rent premium residential and commercial properties in Kolkata. Verified listings across New Town, Salt Lake, Rajarhat, Ballygunge and more.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <NextTopLoader color="#2E4036" showSpinner={true} height={0} />
                {children}
            </body>
        </html>
    );
}
