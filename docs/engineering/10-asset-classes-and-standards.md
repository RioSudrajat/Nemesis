# Asset Classes and Onboarding Standards

## Universal Asset Requirements

Every asset onboarded to Nemesis needs:

- Unique physical identifier.
- Legal owner and operator.
- Location or operating zone.
- Purchase price or appraised value.
- Expected productive use.
- Revenue model.
- Maintenance plan.
- Insurance status.
- Telemetry source.
- Fraud and tamper controls.
- Depreciation and useful-life estimate.
- Operator wallet and payout instructions.

## Class 1: Infra Hub EV Assets

Examples:

- Depot chargers
- Public fast chargers
- Swap stations
- Corridor charging hubs

Required standards:

- OCPP 1.6J or OCPP 2.0.1 for chargers.
- WebSocket connectivity using `ws://` or preferably `wss://`.
- Stable charger identity mapped to Nemesis asset ID.
- Metering support for kWh consumed.
- Session start and stop reporting.
- Uptime and fault status reporting.

Key messages:

- `BootNotification`
- `Heartbeat`
- `StatusNotification`
- `StartTransaction`
- `StopTransaction`
- `MeterValues`

Oracle revenue basis:

- Charging session count.
- kWh consumed.
- Session duration.
- Tariff or agreed price.
- Payment collection confirmation.
- Platform fee deduction.

Minimum proof before funding:

- Charger model and serial number.
- OCPP endpoint test.
- Successful boot and meter test.
- Site photos and geotag.
- Power capacity evidence.
- Operator agreement.

## Class 2: Energy EV Assets

Examples:

- Solar for EV depots
- Battery storage
- Exportable surplus electricity assets

Accepted telemetry standards:

- Vendor cloud API with REST or webhook support.
- Modbus TCP for inverter, meter, or battery devices.
- Optional MQTT if gateway is controlled by Nemesis or trusted operator.

Key data points:

- Daily energy yield in kWh.
- Real-time active power in kW.
- Device status: normal, fault, offline.
- Battery state of charge if applicable.
- Import/export meter reading if grid-tied.
- PPA rate or internal transfer price.

Oracle revenue basis:

- Monthly kWh generated.
- PPA rate or avoided-cost rate.
- Confirmed invoice or internal settlement.
- Downtime and curtailment adjustment.

Minimum proof before funding:

- Asset capacity in kWp or kWh.
- Inverter/meter access.
- Site photos and electrical diagram.
- PPA or offtake agreement.
- Maintenance responsibility.

## Class 3: Mobility EV Assets

Examples:

- EV ride-hailing rental bikes and cars
- EV delivery fleets
- EV cargo fleets
- EV taxis
- EV vans
- EV shuttles
- EV buses

Accepted telemetry standards:

- Fleet management API.
- GPS/telematics vendor API.
- OBD-II or CAN gateway where available.
- Battery management system API for larger vehicles.
- Mobile app check-in/out records for rentals.

Key data points:

- Vehicle online/offline status.
- Odometer or distance traveled.
- Battery state of charge.
- Charging events.
- Trip count and trip duration.
- Rental utilization.
- Maintenance status.
- Revenue collected per asset or fleet batch.

Oracle revenue basis:

- Confirmed trips, rentals, or fleet revenue.
- Utilization rate.
- Distance or hours operated.
- Operator settlement report.
- Payment processor or bank reconciliation.

Minimum proof before funding:

- VIN, chassis number, or serial number.
- Ownership or lease documents.
- Operator contract.
- GPS or fleet API test.
- Insurance and maintenance plan.
- Revenue collection method.

## Asset Health Status

Recommended shared status model:

- `pending_verification`
- `verified`
- `funding`
- `active`
- `maintenance`
- `faulted`
- `offline`
- `retired`
- `defaulted`

## Funding Readiness Checklist

An asset batch is ready for pool creation when:

- Legal owner and operator are verified.
- Telemetry integration has passed test ingestion.
- Expected yield model is documented.
- Risk disclosures are approved.
- Admin has linked physical assets to cNFT IDs.
- Pool economics are reviewed.
- Settlement wallet and treasury paths are configured.

