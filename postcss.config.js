const isProd = process.env.NODE_ENV === 'production';

const prodPlugins = {
	cssnano: { preset: 'default' },
};

export default {
	plugins: {
		autoprefixer: {},
		'postcss-nesting': {},
		...(isProd ? prodPlugins : {}),
	},
};