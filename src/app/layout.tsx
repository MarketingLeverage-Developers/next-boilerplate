import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Script from 'next/script';
import './globals.scss';
import { ThemeProvider } from '@/ui-kit/src/components/ThemeProvider';
import ClientLayout from './ClientLayout';
import TrackingSdk from './TrackingSdk';

const LocalFont = localFont({
    src: [
        {
            path: '../assets/fonts/pretendard/Pretendard-Thin.woff2',
            weight: '100',
            style: 'normal',
        },
        {
            path: '../assets/fonts/pretendard/Pretendard-ExtraLight.woff2',
            weight: '200',
            style: 'normal',
        },
        {
            path: '../assets/fonts/pretendard/Pretendard-Light.woff2',
            weight: '300',
            style: 'normal',
        },
        {
            path: '../assets/fonts/pretendard/Pretendard-Regular.woff2',
            weight: '400',
            style: 'normal',
        },
        {
            path: '../assets/fonts/pretendard/Pretendard-Medium.woff2',
            weight: '500',
            style: 'normal',
        },
        {
            path: '../assets/fonts/pretendard/Pretendard-SemiBold.woff2',
            weight: '600',
            style: 'normal',
        },
        {
            path: '../assets/fonts/pretendard/Pretendard-Bold.woff2',
            weight: '700',
            style: 'normal',
        },
        {
            path: '../assets/fonts/pretendard/Pretendard-ExtraBold.woff2',
            weight: '800',
            style: 'normal',
        },
        {
            path: '../assets/fonts/pretendard/Pretendard-Black.woff2',
            weight: '900',
            style: 'normal',
        },
    ],
    variable: '--font-pretendard',
});

export const metadata: Metadata = {
    title: '보일러플레이트',
    description: '보일러플레이트',
    keywords: [],
    icons: {
        icon: '/favicon.ico', // public 폴더에 있는 favicon.ico 파일을 사용
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const apiBase = process.env.NEXT_PUBLIC_API_URL?.trim();
    const trackingSiteId = process.env.NEXT_PUBLIC_TRACKING_SITE_ID;
    const trackingApiBaseUrl = process.env.NEXT_PUBLIC_API_URL;
    const environment = process.env.NEXT_PUBLIC_ENV === 'prod' ? 'production' : 'staging';

    return (
        <html lang="kr" suppressHydrationWarning id="root">
            <head>
                {apiBase && (
                    <>
                        <Script id="mleverage-config" strategy="beforeInteractive">
                            {`window.MLeverageConfig = ${JSON.stringify({ apiBase }).replace(/</g, '\\u003c')};`}
                        </Script>
                        <Script id="mleverage-client" src="https://cdn.mleverage.co.kr/mleverage.client.js" strategy="afterInteractive" defer />
                    </>
                )}
                <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/xpressengine/XEIcon/xeicon.min.css" />
            </head>
            <body suppressHydrationWarning className={LocalFont.className}>
                {trackingSiteId && trackingApiBaseUrl && (
                    <TrackingSdk siteId={trackingSiteId} apiBaseUrl={trackingApiBaseUrl} environment={environment} />
                )}
                <ThemeProvider
                    theme={{
                        '--primary-color': '#417EF0',
                        '--text-color': '#111',
                        '--focus-color': '#417EF0',
                    }}
                >
                    <ClientLayout>{children}</ClientLayout>
                </ThemeProvider>
            </body>
        </html>
    );
}
