import dayjs from 'dayjs';

export const formatCurrency = (amount, currency = 'USD') => {
  const num = Number(amount) || 0;
  const currencyMap = {
    USD: { locale: 'en-US', symbol: '$' },
    EUR: { locale: 'de-DE', symbol: '€' },
    INR: { locale: 'en-IN', symbol: '₹' },
    GBP: { locale: 'en-GB', symbol: '£' },
    CAD: { locale: 'en-CA', symbol: 'CA$' },
    AUD: { locale: 'en-AU', symbol: 'A$' },
    JPY: { locale: 'ja-JP', symbol: '¥' },
  };

  const config = currencyMap[currency] || { locale: 'en-US', symbol: '$' };

  try {
    return new Intl.NumberFormat(config.locale, {
      style: 'currency',
      currency: currency || 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num);
  } catch (e) {
    return `${config.symbol}${num.toFixed(2)}`;
  }
};

// Short form for chart axes: ₹1.2L, $50K
export const formatCompactCurrency = (amount, currency = 'USD') =>
  new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
    style: 'currency',
    currency,
    notation: 'compact',
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(amount);

export const formatDate = (date, formatStr = 'MMM D, YYYY') => {
  if (!date) return '-';
  return dayjs(date).format(formatStr);
};
