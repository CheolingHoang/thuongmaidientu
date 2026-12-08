const VI_NUMBER_FORMATTER = new Intl.NumberFormat('vi-VN');

export const formatNumber = (value) => {
  return VI_NUMBER_FORMATTER.format(Math.round(value));
};

export const formatVND = (amount) => {
  return `${VI_NUMBER_FORMATTER.format(Math.round(amount))}đ`;
};

export const formatMillions = (millions) => {
  if (millions >= 1000) {
    const billions = (millions / 1000).toFixed(2).replace('.', ',');
    return `${billions} Tỷ VNĐ`;
  }
  const formatted = Number.isInteger(millions)
    ? formatNumber(millions)
    : millions.toFixed(1).replace('.', ',');
  return `${formatted} Tr VNĐ`;
};

export const formatROAS = (value) => {
  return `${value.toFixed(2).replace('.', ',')}x`;
};
