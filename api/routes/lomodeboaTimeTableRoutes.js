'use strict';
module.exports = function(app) {

  	var lomodeboaTimeTableControllers = require('../controllers/lomodeboaTimeTableController');

    app.route('/lomodeboa/admin/timetable/find/:companyId')
    	.get(lomodeboaTimeTableControllers.findTimeTable);
};