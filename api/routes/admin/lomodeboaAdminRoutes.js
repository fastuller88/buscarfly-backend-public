'use strict';
const roles = require('../../services/roles');
var middleware = require('../../services/middleware');

module.exports = function(app) {
    var lomodeboaAffiliateAndPaymentsController = require('../../controllers/admin/lomodeboaAffiliateAndPaymentsController');
    var lomodeboaTourServicesController = require('../../controllers/admin/lomodeboaTourServicesController');
    var lomodeboaSettingsController = require('../../controllers/admin/lomodeboaSettingsController');
    var lomodeboaBookingController = require('../../controllers/admin/lomodeboaBookingController');
    var lomodeboaTicketsBookingController = require('../../controllers/admin/lomodeboaTicketsBookingController');
    var lomodeboaTripsController = require('../../controllers/admin/lomodeboaTripsController');    
    var lomodeboaPlacesController = require('../../controllers/admin/lomodeboaPlacesController');    

    //obtener company afiliada por dominio (incluyendo todos los de tururuta)
    app.route('/lomodeboa/buscarfly/find/affiliate/:domain')
        .get(middleware.ensureAuthenticated(roles.super), lomodeboaAffiliateAndPaymentsController.getAffiliates);

    //obtener los tours services que tiene buscarfly, incluido tururuta
    app.route('/lomodeboa/buscarfly/services')
        .get(middleware.ensureAuthenticated(roles.super), lomodeboaTourServicesController.getAllTourServices);

    //obtener configuraciones de buscarfly (iva, fee, etc...)
    app.route('/lomodeboa/buscarfly/settings')
        .get(middleware.ensureAuthenticated(roles.super), lomodeboaSettingsController.getSettings);      

    //registrar booking (booking en affiliate, pago, envio de email, registro en BCF)
    app.route('/lomodeboa/buscarfly/booking')
        .post(middleware.ensureAuthenticated(roles.super), lomodeboaBookingController.booking);      

    //consultar booking por el cliente
    app.route('/lomodeboa/buscarfly/booking/find/:idBooking')
        .get(middleware.ensureAuthenticated(roles.super), lomodeboaTicketsBookingController.getBooking);                


    //obtener info trips
    app.route('/lomodeboa/buscarfly/trips')
        .get(middleware.ensureAuthenticated(roles.super), lomodeboaTripsController.getTrips);    


    //crear sitemap
    app.route('/lomodeboa/buscarfly/createsitemapxmlbcf')
        .get(middleware.ensureAuthenticated(roles.super), lomodeboaPlacesController.createSiteMapXmlBCF);             


};