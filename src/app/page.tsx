'use client';

import { ChakraProvider, Box, Container, Heading, Text } from '@chakra-ui/react';
import dynamic from 'next/dynamic';
import Head from 'next/head';

// Dynamically import your components to avoid SSR issues with Web3
const DynamicHeader = dynamic(() => import('@/components/layout/Header'), { ssr: false });
const DynamicFooter = dynamic(() => import('@/components/layout/Footer'), { ssr: false });

export default function Home() {
  return (
    <ChakraProvider>
      <Head>
        <title>Hackath - Blockchain Task Platform</title>
        <meta name="description" content="Decentralized task platform with token staking and escrow" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Box minH="100vh" display="flex" flexDirection="column" bg="gray.50">
        <DynamicHeader />
        
        <Container maxW="container.xl" flex={1} py={8}>
          <Heading as="h1" size="xl" mb={8} textAlign="center" color="blue.600">
            Welcome to Hackath Platform
          </Heading>
          
          <Box bg="white" p={8} rounded="lg" shadow="md">
            <Text fontSize="lg" mb={4}>
              Connect your wallet to get started with the Hackath platform.
            </Text>
            <Text>
              This platform allows you to create and manage tasks, stake tokens, and interact with smart contracts.
            </Text>
          </Box>
        </Container>
        
        <DynamicFooter />
      </Box>
    </ChakraProvider>
  );
}
            />
            Deploy now
          </a>
          <a
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read our docs
          </a>
        </div>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
