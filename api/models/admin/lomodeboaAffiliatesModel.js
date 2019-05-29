'use strict';
var mongoose = require('mongoose');
var Schema = mongoose.Schema;


var AffiliatesSchema = new Schema({
    _id: Schema.Types.ObjectId,
    name: String,
    phone: String,
    logo: String,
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
    family: {
      type: Boolean,
      default: false,
    },
    domain: String,
    url_service: String,
    token_service: String,
    payment_methods: [{type: Schema.Types.ObjectId, ref: 'Payments'}]

});

module.exports = mongoose.model('Affiliates', AffiliatesSchema);