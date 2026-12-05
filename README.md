<p align="center">
  <img src="docs/assets/buscarfly-logo.svg" width="300" alt="BuscarFly" />
</p>

# BuscarFly Backend

**Commercial configuration and booking coordination for the passenger channel.**

BuscarFly Backend connects the public booking interface to transport providers and maintains the commercial documents used by BuscarFly: affiliates, payment-method configuration, booking records, sales and payouts.

[Booking workflow](docs/booking-workflow.md) · [API reference](docs/api-reference.md) · [Document model](docs/data-model.md) · [Transport Platform](https://github.com/fastuller88/transport-platform)

## Responsibilities

| Configuration | Booking coordination | Passenger follow-up |
| --- | --- | --- |
| Transport services, affiliates, payment methods and fee settings | Request context, transport-service handoff and commercial record helpers | Booking lookup by reference and ticket information |

```mermaid
flowchart TB
    Front["BuscarFly Frontend"] --> Routes["Express routes"]
    Routes --> Config["Services, affiliates and settings"]
    Routes --> Booking["Booking coordination"]
    Routes --> Lookup["Booking lookup"]
    Config --> Mongo[("MongoDB configuration")]
    Booking -.->|"Transport booking handoff"| Tururuta["Tururuta Backend"]
    Booking --> Records[("Booking, Sales and Payouts")]
    Lookup --> Records
```

The frontend also calls Tururuta directly for places, schedules and seat selection. This backend is the commercial part of that workflow; it is not a proxy for every passenger request. The [workflow guide](docs/booking-workflow.md) distinguishes the request received from the client, the coordination sequence declared by the controller, and the records handled by its helpers.

## Documentation

- [Architecture and responsibilities](docs/architecture.md)
- [Booking workflow and request contract](docs/booking-workflow.md)
- [HTTP API reference](docs/api-reference.md)
- [MongoDB document model](docs/data-model.md)
- [Passenger journey](https://github.com/fastuller88/buscarfly-frontend-public/blob/master/docs/passenger-journey.md)
- [Tururuta operator manual](https://github.com/fastuller88/tururuta-frontend-public/blob/master/docs/user-manual.md)

## Technology

Node.js, Express, Mongoose, MongoDB, Axios and Moment/Timezone support the service. Mail helpers prepare booking and account messages. Tururuta hosts the seat-selection Socket.IO channel consumed by the passenger interface.

## Documentation sources

Source revision: `4f6621227b1fc662a41d99d5c551bcf6635296e7`. These documents describe declarations and control flow found in the source. Sequence diagrams are explanatory and do not certify execution of an external payment or completion of checkout. The BuscarFly wordmark is reused from the original frontend component. Application code and configuration remain unchanged.

## Configuration

See the [configuration reference](docs/configuration.md) before preparing an isolated demonstration.

## License

Project-authored code and documentation are available under the [ISC License](LICENSE). Third-party dependencies and assets retain their respective licenses and notices; the project license does not relicense them.
