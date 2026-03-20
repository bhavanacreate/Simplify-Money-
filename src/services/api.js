// Mock API to simulate fetching live data for each metal

const mockData = {
  Gold: { name: "Gold", price: 6000, open: 5900, close: 5950 },
  Silver: { name: "Silver", price: 75, open: 70, close: 72 },
  Platinum: { name: "Platinum", price: 2500, open: 2450, close: 2480 },
  Palladium: { name: "Palladium", price: 3000, open: 2980, close: 2990 },
};

export const fetchMetalData = async (metalName) => {
  // Simulate network delay between 500ms and 1500ms
  const delay = Math.floor(Math.random() * 1000) + 500;
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate random error chance (5%) for testing error states
      const isError = Math.random() < 0.05;
      if (isError) {
        reject(new Error(`Failed to fetch ${metalName}`));
      } else {
        const data = mockData[metalName];
        if (data) {
          resolve({
            ...data,
            timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
            date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })
          });
        } else {
          reject(new Error("Metal not found"));
        }
      }
    }, delay);
  });
};
