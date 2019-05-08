'use strict';
var mongoose = require('mongoose');
var Schema = mongoose.Schema;


var TourServicesSchema = new Schema({
    _id: Schema.Types.ObjectId,
    name: String,
    phone: String,
    email: String,
    date_creation: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        default: 'enable'
    },
    observations: String,
    payout: [{
      account_name: String,
      account_number: String,
      account_type: String,
    }],
    user_id: String,
    url_service: String,
    token_service: String

});

module.exports = mongoose.model('TourServices', TourServicesSchema);