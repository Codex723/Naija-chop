// Currency data for different countries
const countryCurrencyMap: Record<string, { code: string; symbol: string; rate: number }> = {
  'Nigeria': { code: 'NGN', symbol: '₦', rate: 1550 },
  'Ghana': { code: 'GHS', symbol: 'GH₵', rate: 15 },
  'Kenya': { code: 'KES', symbol: 'KSh', rate: 155 },
  'South Africa': { code: 'ZAR', symbol: 'R', rate: 18 },
  'Ethiopia': { code: 'ETB', symbol: 'Br', rate: 57 },
  'Egypt': { code: 'EGP', symbol: 'E£', rate: 48 },
  'India': { code: 'INR', symbol: '₹', rate: 83 },
  'China': { code: 'CNY', symbol: '¥', rate: 7.2 },
  'Japan': { code: 'JPY', symbol: '¥', rate: 150 },
  'Thailand': { code: 'THB', symbol: '฿', rate: 36 },
  'Vietnam': { code: 'VND', symbol: '₫', rate: 24500 },
  'Philippines': { code: 'PHP', symbol: '₱', rate: 56 },
  'Mexico': { code: 'MXN', symbol: '$', rate: 17 },
  'Brazil': { code: 'BRL', symbol: 'R$', rate: 5 },
  'Argentina': { code: 'ARS', symbol: '$', rate: 850 },
  'Colombia': { code: 'COP', symbol: '$', rate: 4000 },
  'Peru': { code: 'PEN', symbol: 'S/', rate: 3.7 },
  'Italy': { code: 'EUR', symbol: '€', rate: 0.92 },
  'France': { code: 'EUR', symbol: '€', rate: 0.92 },
  'Spain': { code: 'EUR', symbol: '€', rate: 0.92 },
  'Germany': { code: 'EUR', symbol: '€', rate: 0.92 },
  'United Kingdom': { code: 'GBP', symbol: '£', rate: 0.79 },
  'Greece': { code: 'EUR', symbol: '€', rate: 0.92 },
  'United States': { code: 'USD', symbol: '$', rate: 1 },
  'Canada': { code: 'CAD', symbol: 'C$', rate: 1.36 },
  'Australia': { code: 'AUD', symbol: 'A$', rate: 1.53 },
  'Morocco': { code: 'MAD', symbol: 'MAD', rate: 10 },
  'Turkey': { code: 'TRY', symbol: '₺', rate: 32 },
  'Lebanon': { code: 'LBP', symbol: 'L£', rate: 89500 },
  'Iran': { code: 'IRR', symbol: '﷼', rate: 42000 },
  'Saudi Arabia': { code: 'SAR', symbol: 'ر.س', rate: 3.75 },
  'Indonesia': { code: 'IDR', symbol: 'Rp', rate: 15800 },
  'Malaysia': { code: 'MYR', symbol: 'RM', rate: 4.7 },
  'South Korea': { code: 'KRW', symbol: '₩', rate: 1340 },
  'Pakistan': { code: 'PKR', symbol: '₨', rate: 278 },
  'Bangladesh': { code: 'BDT', symbol: '৳', rate: 110 },
};

// Default to USD
const defaultCurrency = { code: 'USD', symbol: '$', rate: 1 };

export const getCurrencyForCountry = (country: string) => {
  return countryCurrencyMap[country] || defaultCurrency;
};

export const formatPrice = (usdPrice: number, country: string): string => {
  const currency = getCurrencyForCountry(country);
  const localPrice = usdPrice * currency.rate;
  
  // Format based on currency
  if (currency.rate >= 100) {
    // For currencies with large rates, show without decimals
    return `${currency.symbol}${Math.round(localPrice).toLocaleString()}`;
  } else if (currency.rate >= 1) {
    // For moderate rates, show with 2 decimals
    return `${currency.symbol}${localPrice.toFixed(2)}`;
  } else {
    // For currencies stronger than USD
    return `${currency.symbol}${localPrice.toFixed(2)}`;
  }
};

export const getCurrencySymbol = (country: string): string => {
  return getCurrencyForCountry(country).symbol;
};
