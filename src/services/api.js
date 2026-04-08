// Mock API Services

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchWhoisInfo = async (domain) => {
  await delay(1500); // Simulate network delay
  
  // Basic validation to mock an error
  if (!domain || !domain.includes('.')) {
    throw new Error('Please enter a valid domain name.');
  }

  // Mock data response
  return {
    domainName: domain.toUpperCase(),
    registrar: 'Mock Registrar Inc.',
    registrationDate: '2015-08-14',
    expirationDate: '2028-08-14',
    status: 'clientTransferProhibited',
    nameServers: ['ns1.mockdns.com', 'ns2.mockdns.com'],
  };
};

export const fetchSpeedTest = async (url) => {
  await delay(2000);
  
  if (!url) throw new Error('Please enter a valid URL.');

  // Mock performance metrics
  return {
    url,
    performanceScore: Math.floor(Math.random() * 20) + 75, // 75 - 95
    fcp: (Math.random() * 1.5 + 0.5).toFixed(2) + ' s', // First Contentful Paint
    lcp: (Math.random() * 2 + 1.5).toFixed(2) + ' s', // Largest Contentful Paint
    cls: (Math.random() * 0.1).toFixed(3), // Cumulative Layout Shift
    speedIndex: (Math.random() * 2 + 1).toFixed(2) + ' s',
  };
};

export const fetchRedirectChain = async (url) => {
  await delay(1800);
  
  if (!url) throw new Error('Please enter a valid URL.');
  
  let formattedUrl = url.startsWith('http') ? url : `http://${url}`;
  
  // Mock redirect sequence
  return {
    initialUrl: formattedUrl,
    finalUrl: `https://www.${formattedUrl.replace(/^https?:\/\/(www\.)?/, '')}`,
    chain: [
      { url: formattedUrl, status: 301, ip: '192.0.2.1' },
      { url: `https://${formattedUrl.replace(/^http:\/\//, '')}`, status: 302, ip: '192.0.2.1' },
      { url: `https://www.${formattedUrl.replace(/^https?:\/\/(www\.)?/, '')}`, status: 200, ip: '198.51.100.1' }
    ]
  };
};
