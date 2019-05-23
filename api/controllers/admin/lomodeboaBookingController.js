'use strict';
//const service = require ('../services/index');
var uuid = require('uuid');
var mongoose = require('mongoose');
const moment = require('moment')
var services = require('../../services/');
moment.locale('es');
const axios = require("axios");
var _ = require('underscore');
const contentMail = require('../../services/contentMail')
var mail = require('../../services/mail');
const config = require('../../../config');
var URLIMGEMAIL = config.URLIMGEMAIL;
var URL = config.URL;


let Affiliates = mongoose.model('Affiliates');


exports.booking = function(req, res) {
    let data = req.body;
    data.departure = data.tour.departure + ' ' + moment(data.tour.shortdate, "YYYY-MM-DDD").format("ddd D MMM");
    data.url = URLIMGEMAIL;
    data.link =  URL;
    console.log('++++++++++++++' + data.url)
    booking(data, res);
}


async function booking(data, res) {
    try {
        console.log("Iniciando prceso booking");
        let resPay = await tryPay(data);
        let bookingInCompany = await bookingInCompanyAffiliated(data);
        let content = await createContentEmail(data, bookingInCompany.data);
        mail.enviarMail(content);
        // console.log(bookingInCompany);
        res.status(200).send({ message: 'OK', data: bookingInCompany.data });
    } catch (e) {
        console.log(e)
        res.status(500).send({ message: e })
    }

}


function tryPay(data) {
    return new Promise((resolve, reject) => {
        console.log("Intentar pagar")
        console.log(data)
        const config = {
            headers: {
                Authorization: 'Bearer ' + data.serviceTour.token_service
            }
        }
        resolve("Pago exitoso")

    });
}

function bookingInCompanyAffiliated(data) {
    //console.log(data)
    return new Promise((resolve, reject) => {
        console.log("intentar  booking en company " + data.tour.company.name);
        const config = {
            headers: {
                Authorization: 'Bearer ' + data.serviceTour.token_service
            }
        }
        axios.post(data.serviceTour.url_service + 'admin/seat/booking/pay', data, config)
            .then(response => {
                console.log("se pudo reservar en la company")
                resolve(response.data);

            })
            .catch(e => {
                const message = "no se pudo reservar en la company";
                console.log(message)
                reject(message);
            })
    });
}


function createContentEmail(data, passangers) {
    return new Promise((resolve, reject) => {
        try {
            let section = '';
            _.each(passangers, (passanger, index) => {
                passanger.position = index +1;
                section += contentMail.getContentPassangerTicketToEmail(passanger);
                if (passangers.indexOf(passanger) + 1 == passangers.length) {
                    let html = contentMail.fillContetnEmail(data, section);
                    let content = {
                        destinatario: passangers[0].email,
                        asunto: "Compra exitosa",
                        html: html
                    }
                    resolve(content);
                }

            });
        } catch (e) {
            console.log(e)
            reject("No se pudo construir el contenido del email")
        }


    });
}