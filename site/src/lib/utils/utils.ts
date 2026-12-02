export const readableDateTransform = (date_str: string): string => {
	const date = new Date(date_str);
	const month = date.toLocaleString('en-US', { month: 'long' });
	return `${month} ${date.getDate()}, ${date.getFullYear()}`;
};
