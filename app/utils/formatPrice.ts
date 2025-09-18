export const formatPrice = (value: number) => {
  return value.toLocaleString(undefined,{
    style: "currency",
    currency: "JPY",
  });
};

