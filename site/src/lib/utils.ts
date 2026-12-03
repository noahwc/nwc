/** Basename of a glob key, extension stripped: `/src/content/photos/X.jpg` → `X` */
export const stem = (path: string) => {
	const start = path.lastIndexOf('/') + 1;
	const dot = path.lastIndexOf('.');
	return dot > start ? path.slice(start, dot) : path.slice(start);
};

/** `2024-11-15T…` → `November 15, 2024` */
export const readableDateTransform = (date: string): string => {
	const d = new Date(date);
	return Number.isNaN(d.getTime())
		? ''
		: new Intl.DateTimeFormat('en-US', { dateStyle: 'long' }).format(d);
};
