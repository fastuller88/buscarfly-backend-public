'use strict';
//const service = require ('../services/index');
var uuid = require('uuid');
var mongoose = require('mongoose');
const moment = require('moment')
var services = require('../../services/');
var BCRYPT_SALT_ROUNDS = 12;
moment.locale('es');

let Affiliates = mongoose.model('Affiliates');
let Payments = mongoose.model('Payments');

exports.getAffiliates = function(req, res) {
    console.log("recupereando afiliado registrado en buscarfly con dominio: " + req.params.domain)
    var query = { domain: req.params.domain, status: { $in: ['enable'] } };
    Affiliates.findOne(query).populate('payment_methods').exec(function(err, affiliates) {
        if (err) {
            res.status(500).send(err)
        } else {
            //TODO; filter para retornar solo los payment_methos que estaàn enable 
            let aff = {
                name: affiliates.name,
                domain: affiliates.domain,
                id: affiliates._id,
                logo: affiliates.logo
            };
            if (affiliates && affiliates.payment_methods.length > 0) {
                res.status(200).send({ payments: affiliates.payment_methods, affiliate: aff })
            } else {
                Payments.findOne({ is_default: true }).exec((err, payments) => {
                    if (err)
                        res.status(500).send(err)
                    else
                        console.log("No se encutran configuraciones. Opción default activa")
                    console.log([payments]);
                    res.status(200).send({ payments: [payments], affiliate: aff })

                });
            }
        }
    });
}