import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Web3ReactProvider } from '@web3-react/core';
import { Web3Provider } from '@ethersproject/providers';
import { ChakraProvider, Box } from '@chakra-ui/react';
import theme from './styles/theme';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Staking from './pages/Staking';
import Escrow from './pages/Escrow';
import Governance from './pages/Governance';
import Profile from './pages/Profile';
import { Web3ContextProvider } from './context/Web3Context';

// Web3 provider function
function getLibrary(provider) {
  return new Web3Provider(provider);
}

function App() {
  return (
    <Web3ReactProvider getLibrary={getLibrary}>
      <Web3ContextProvider>
        <ChakraProvider theme={theme}>
          <Router>
            <Box minH="100vh" display="flex" flexDirection="column">
              <Header />
              <Box flex="1" py={8} px={4}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/staking" element={<Staking />} />
                  <Route path="/escrow" element={<Escrow />} />
                  <Route path="/governance" element={<Governance />} />
                  <Route path="/profile" element={<Profile />} />
                </Routes>
              </Box>
              <Footer />
            </Box>
          </Router>
        </ChakraProvider>
      </Web3ContextProvider>
    </Web3ReactProvider>
  );
}

export default App;
