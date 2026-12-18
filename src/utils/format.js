export const formatUGX = (amount) => Number(amount).toLocaleString("en-US");

export const phoneToHref = (phone) => `tel:${phone.replace(/[^+\d]/g, "")}`;
