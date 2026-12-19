export const getBackgroundStyle = ( imageUrl ) =>
	imageUrl ? { backgroundImage: `url(${ imageUrl })` } : undefined;
