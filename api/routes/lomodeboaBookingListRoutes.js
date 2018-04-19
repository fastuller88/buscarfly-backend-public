'use strict';
module.exports = function(app) {

  	var lomodeboaBookingListControllers = require('../controllers/lomodeboaBookingListController');

    app.route('/lomodeboa/booking')
    	.post(lomodeboaBookingListControllers.create_booking)

    app.route('/lomodeboa/booking/:id_booking')
    	.get(lomodeboaBookingListControllers.find_booking)    	

    // app.route('/lomodeboa/booking/verify/:id_booking')
    // 	.get(lomodeboaBookingListControllers.verify)      	
};