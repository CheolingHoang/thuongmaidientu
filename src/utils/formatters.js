const VI_NUMBER_FORMATTER = new Intl.NumberFormat('vi-VN');

export const formatDecimalVi = (value, maxDecimals = 2) => {
  return new Intl.NumberFormat('vi-VN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals
  }).format(Number(value || 0));
};

export const formatNumber = (value) => {
  return VI_NUMBER_FORMATTER.format(Math.round(value));
};

export const formatVND = (amount) => {
  return `${VI_NUMBER_FORMATTER.format(Math.round(amount))}đ`;
};

export const formatMillions = (millions) => {
  const num = Number(millions || 0);
  if (Math.abs(num) >= 1000) {
    const billions = (num / 1000).toFixed(2).replace('.', ',');
    return `${billions} Tỷ VNĐ`;
  }
  return `${formatDecimalVi(num, 2)} Tr VNĐ`;
};

export const formatROAS = (value) => {
  return `${Number(value || 0).toFixed(2).replace('.', ',')}x`;
};
