# Booking workflow and request contract

[README](../README.md) · [API reference](api-reference.md) · [Document model](data-model.md)

## The request arrives after seat selection

Before the commercial request, BuscarFly Frontend has already interacted directly with Tururuta to obtain a departure and select seats. The frontend builds passenger rows and the price summary. BuscarFly Backend receives that assembled context through `POST /lomodeboa/buscarfly/booking`.

| Request field | Role in the source-defined workflow |
| --- | --- |
| `tourId`, `idTrack` | Departure and segment identifiers |
| `track`, `trackCities` | Segment labels and city context |
| `code`, `companyId` | Browser selection and company context |
| `passangers` | Passenger identity, category, seat, ticket identifier and fare value; spelling retained from source |
| `payment` | Subtotal, service/method fees, combined fee field, total, payer, agent and channel |
| `methodPayment` | Selected payment-method context |
| `serviceTour` | Transport-service context used for the handoff |
| `tour` | Departure, route, transport and company snapshot |
| `affiliate` | Commercial affiliate context |
| `total`, `link` | Displayed total and booking-link context |

These are observed payload fields, not a validated required-field schema. The server adds departure formatting and configured message-link context before invoking its coordinator.

## Coordination defined by the controller

The controller declares the following ordered stages. This is a map of the coordinator and its helper responsibilities, not a record of a completed checkout or an external payment authorization.

```mermaid
flowchart TD
    Request["Receive client booking context"] --> Payment["tryPay: payment-stage hook"]
    Payment --> Provider["bookingInCompanyAffiliated: transport handoff helper"]
    Provider --> Booking["registerBookingInOwnCompany: booking and ticket snapshot"]
    Booking --> Sale["registerSale: commercial fee record"]
    Sale --> Payout["registerPayouts: affiliate payable record"]
    Payout --> Mail["createContentEmail: booking message"]
    Mail --> Response["Return transport passenger records"]
```

The transport handoff is associated with `admin/seat/booking/pay`. The booking-record helper consumes returned passenger records alongside the original request context. The frontend handles the response by extracting the booking reference and showing the ticket details. The coordinator also has an exception branch returning an error response.

## What the record helpers represent

- **Booking:** a client snapshot, returned ticket information, company/departure context, subtotal, fee, total and selected method. The lookup reference is `id_booking`.
- **Sales:** a reference to the booking and affiliate, with the BuscarFly fee as its value.
- **Payouts:** a reference to the booking and affiliate, with the transport subtotal as its value. The model defaults its status to `pending`.
- **Mail content:** itinerary and reservation information prepared for the passenger message.

A payout document records a payable amount; it is not itself a bank-transfer receipt. A payment-method definition describes configuration and fees. These concepts are distinct from execution of a charge by an external provider.

## Lookup is a separate operation

`GET /lomodeboa/buscarfly/booking/find/:idBooking` queries the stored `Booking` document by its public reservation reference. The frontend's ticket screen presents that stored snapshot.

## Source references

[api/controllers/admin/lomodeboaBookingController.js:22](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/controllers/admin/lomodeboaBookingController.js#L22)

[api/controllers/admin/lomodeboaTicketsBookingController.js:7](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/controllers/admin/lomodeboaTicketsBookingController.js#L7)

[src/components/booking/Booking.vue:682](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L682)
