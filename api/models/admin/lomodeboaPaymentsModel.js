'use strict';
var mongoose = require('mongoose');
var Schema = mongoose.Schema;


var ModalPaymentSchema = new Schema({
    modal: {
        type: String,
        default: 'debit'
    },
    fees: [{
            name: {
                type: String,
                default: 'Paymentez'
            },
            value: {
                type: Number,
                default: 0.005
            },
            more: String
        }

    ]
});


var PaymentsSchema = new Schema({
    _id: Schema.Types.ObjectId,
    name: String,
    value: String,
    is_default: {
        type: Boolean,
        default: false
    },    
    phone: String,
    email: String,
    logo: String,
    date_creation: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        default: 'enable'
    },
    observations: String,
    url_service: {
        type: String,
        default: ''
    },
    token_service: {
        type: String,
        default: ''
    },
    user_id: String,
    modal_payment : [ModalPaymentSchema]
});




//se deberian sumar el totla de fees 

//export const FEED_BANK = {"credit" : 0.045, "debit":0.0224};

//export const FEED_PASA = {"credit" : 0.015, "debit":0.005};

//export const FEED_BCF = 0.07;

//export const IVA = 0.12;


module.exports = mongoose.model('Payments', PaymentsSchema);