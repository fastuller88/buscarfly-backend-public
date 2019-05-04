module.exports = {
	SECRET_TOKEN : 'EXAMPLE_SIGNING_SECRET_NOT_FOR_DEPLOYMENT',
	MINUTES_ALLOW_FINISH_BOOKING : 15,
	APP_NAME: 'Tururuta',
	KEY_TIMEZONEDB : 'EXAMPLE_VALUE_NOT_VALID',
	URL_TIMEZINEDB : 'http://api.timezonedb.com/',
	URLWEB: process.env.NODE_ENV === 'production' ? 'https://tururuta.com/upload/' : 'http://localhost:8080/upload/',
}






