# MongoDB document model

[README](../README.md) · [Booking workflow](booking-workflow.md)

This model combines registered Mongoose documents with the record-building code. It describes document responsibilities, embedded snapshots and declared references. It is not a relational database schema or a claim about strict validation of every nested field.

```mermaid
flowchart LR
    Service["TourServices"] -.->|"Transport configuration"| Transport["Tururuta API"]
    Affiliate["Affiliates"] -->|"payment_methods refs"| Methods["Payments"]
    Booking["Booking"] -->|"Embedded"| Client["Client snapshot"]
    Booking -->|"Embedded"| Tickets["Ticket and departure snapshots"]
    Sales["Sales"] -->|"booking ref"| Booking
    Sales -->|"affiliate ref"| Affiliate
    Payout["Payouts"] -->|"booking ref"| Booking
    Payout -->|"affiliate ref"| Affiliate
    Settings["Settings"] -.->|"Named fee inputs"| UI["Frontend price summary"]
    Methods -.->|"Method fees"| UI
    Trips["Trips"] -.->|"Discovery content"| UI
    Users["Users"] -.->|"Account reset"| Account["Account handlers"]
```

Solid edges describe embedded content or explicit Mongoose references. Dotted edges describe logical usage. Ticket snapshots contain transport identifiers; the model does not declare a cross-database Mongoose reference to Tururuta.

| Model | Main data | Role |
| --- | --- | --- |
| `TourServices` | Name, status, user identifier, service address and authentication configuration | Transport provider directory |
| `Affiliates` | Name, domain, branding, contact/payout configuration and payment-method references | Commercial company context |
| `Payments` | Method identity, default flag, service configuration, `modal_payment` entries and `fees` | Payment-method and pricing configuration |
| `Settings` | `name`, `value` | Named configuration such as fee and tax multipliers |
| `Booking` | `id_booking`, date, client, tickets, subtotal, fee, total, currency, method and status | Passenger booking snapshot |
| `Sales` | Booking/affiliate references, date, currency and value | BuscarFly fee record |
| `Payouts` | Booking/affiliate references, date, value, status and document | Affiliate payable record |
| `Trips` | Departure/arrival cities and countries, distance, type and duration | Journey-discovery content |
| `Users` | Account identity, authentication and reset-related fields | Account support |

## Embedded booking context

The booking helper assembles client identity/contact fields and a ticket list. Each ticket carries its seat and passenger information plus company branding, itinerary, date/time, transport and segment context. This preserves the information used by the passenger-facing lookup screen.

`id_booking` is the external lookup reference; MongoDB `_id` is the identifier used by Sales and Payouts references. `id_ticket`, the seat number, `tourId` and `idTrack` identify different things and should remain distinct when reading the workflow.

The field names in the historical source include `passangers`, `passanger_*` and `pasasnger_seat_number`. Source spelling is retained in technical references so readers can locate the corresponding code.

## Model sources

- [api/models/config/lomodeboaSettingsModel.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/models/config/lomodeboaSettingsModel.js)
- [api/models/booking/lomodeboaBookingModel.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/models/booking/lomodeboaBookingModel.js)
- [api/models/admin/lomodeboaPaymentsModel.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/models/admin/lomodeboaPaymentsModel.js)
- [api/models/admin/lomodeboaTourServicesModel.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/models/admin/lomodeboaTourServicesModel.js)
- [api/models/admin/lomodeboaPayoutsModel.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/models/admin/lomodeboaPayoutsModel.js)
- [api/models/admin/lomodeboaAffiliatesModel.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/models/admin/lomodeboaAffiliatesModel.js)
- [api/models/admin/lomodeboaSalesModel.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/models/admin/lomodeboaSalesModel.js)
- [api/models/users/lomodeboaUserModel.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/models/users/lomodeboaUserModel.js)
- [api/models/trips/lomodeboaTripsModel.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/models/trips/lomodeboaTripsModel.js)
