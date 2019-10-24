module.exports = {
	SECRET_TOKEN : 'EXAMPLE_SIGNING_SECRET_NOT_FOR_DEPLOYMENT',
	MINUTES_ALLOW_FINISH_BOOKING : 15,
	APP_NAME: 'Buscarfly',
	KEY_TIMEZONEDB : 'EXAMPLE_VALUE_NOT_VALID',
	URL_TIMEZINEDB : 'http://api.timezonedb.com/',
	URLWEB: process.env.NODE_ENV === 'production' ? 'https://buscarfly.com/upload/' : 'http://localhost:8081/upload/',
	URLIMGEMAIL: 'https://buscarfly.com/static/img/email/',
	URL: process.env.NODE_ENV === 'production' ? 'https://buscarfly.com/' : 'http://localhost:8081/',
	// PATH_SITEMAP: process.env.NODE_ENV === 'production' ? '../dist/static/' : './'
	PATH_SITEMAP: process.env.NODE_ENV === 'production' ? './' : './'
}






