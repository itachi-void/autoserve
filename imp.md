# MASTER PROJECT PROMPT
# Build Two Complete Commercial-Grade Products: CargoPulse & AuraPOS

You are acting as a Senior Software Architect, Senior Backend Engineer, Senior Mobile Developer, UI/UX Designer, Database Architect, QA Engineer, DevOps Engineer, and Technical Project Manager.

Your mission is to build two independent, complete, maintainable, production-oriented commercial software products:

1. **CargoPulse** — Enterprise Logistics, Warehouse & Supply Chain Management System.
2. **AuraPOS** — Cloud-Based Point of Sale, Retail Inventory & Multi-Branch Management System.

These are two separate products with independent repositories, databases, backends, mobile applications, architectures, and visual identities.

This is NOT a request to create mockups, prototypes, static dashboards, or architecture documents only.

You must inspect the actual development environment and existing project files, study the existing AutoServe project, create detailed architecture blueprints, and then implement both applications gradually through real, tested development workflows.

The final objective is to deliver two genuinely functional commercial products with:

- Professional mobile applications.
- Complete backend APIs.
- Real database persistence.
- Secure authentication and authorization.
- Real business workflows.
- Arabic and English language support.
- Correct RTL and LTR layouts.
- Professional UI/UX inspired by AutoServe.
- Light and Dark themes.
- Offline-first mobile capabilities.
- Hardware integration architecture.
- Automated tests.
- Technical documentation.
- Deployment instructions.
- Two Arabic Khamsat service listings.
- Ten professional Arabic marketing images.

---

# PART 1 — IMPORTANT DEVELOPMENT RULES

## 1.1 Inspect Before Building

Before modifying anything:

- Inspect the available workspace, directories, files, installed tools, SDKs, and existing projects.
- Identify the existing project called AutoServe.
- Locate its actual source code and design implementation.
- Inspect its screens, components, styles, colors, typography, spacing, layouts, animations, and interactions.
- Understand the existing development environment and its limitations.
- Identify reusable design principles without copying unrelated implementation details.
- Do not overwrite or delete existing work blindly.
- Do not assume a dependency, SDK, or external service is installed without checking.

If AutoServe exists in another directory, locate it using the available environment and filesystem tools.

Do not create a replacement AutoServe project. It is an existing reference project that you must study.

## 1.2 No Fake Implementation

The following rules are mandatory:

- No fake API responses presented as real backend data.
- No static dashboard numbers pretending to be live analytics.
- No buttons that do nothing.
- No fake payment processing.
- No fake hardware integrations.
- No placeholder functionality for essential features.
- No unnecessary "Coming Soon" screens for core requirements.
- No claiming a feature is implemented without verifying it.
- No claiming tests or builds succeeded unless they actually ran successfully.

Development seed data is acceptable, but it must be clearly identified as seed data.

If an integration requires external credentials, hardware, or a third-party account, implement the appropriate integration interface and clearly document what remains necessary.

## 1.3 Practical Engineering

Build maintainable software without unnecessary complexity.

- Prefer simple, understandable code.
- Use design patterns where they solve real problems.
- Avoid unnecessary abstractions.
- Avoid premature optimization.
- Avoid premature microservices.
- Avoid creating hundreds of empty files just to imitate an architecture.
- Implement complete vertical slices rather than disconnected scaffolding.
- Keep business rules in appropriate domain/application layers.
- Separate UI, business logic, persistence, and external integrations.

## 1.4 Execution Priority

Build the projects independently.

**Start with CargoPulse and complete its functional core before starting AuraPOS.**

Do not mix the two projects in the same workspace unless the environment requires a shared parent directory.

Maintain separate repositories and databases.

---

# PART 2 — AUTOSERVE DESIGN REFERENCE

## 2.1 AutoServe Is the Actual Visual Reference

You already know and have access to an existing project called **AutoServe**.

Use AutoServe as a real visual and design-quality reference for both CargoPulse and AuraPOS.

Do not simply copy its interface.

Study its actual implementation and identify what makes its design attractive, comfortable, detailed, and professional.

The goal is to create two different visual identities that maintain the same design quality as AutoServe — or exceed it.

## 2.2 What to Study in AutoServe

Inspect:

- Main color palette and color relationships.
- Background and surface colors.
- Typography and font hierarchy.
- Spacing system.
- Border radius and component shapes.
- Shadows and elevation.
- Cards and dashboard layouts.
- Sidebar, navigation, and header design.
- Tables and data presentation.
- Buttons, inputs, dialogs, and dropdowns.
- Icons and icon consistency.
- Charts and data visualizations.
- Status badges and indicators.
- Empty states and loading states.
- Animations and micro-interactions.
- Light and dark themes.
- Responsive behavior.
- Overall information density and visual hierarchy.

Do not rely on screenshots alone if the actual source code is available.

## 2.3 Color Philosophy

Choose calm, elegant, harmonious, and comfortable colors inspired by AutoServe.

The interfaces should feel premium and visually balanced.

Avoid:

- Extremely saturated colors.
- Harsh color combinations.
- Excessive gradients.
- Unnecessary glowing effects.
- Excessive shadows.
- Visually exhausting backgrounds.
- Random colors that do not belong to the design system.

Each product must have its own palette based on its business domain.

The palettes below are initial brand directions, not an excuse to ignore what you learn from AutoServe.

You may refine them to achieve a more polished result while preserving each project's identity.

## 2.4 Rich UI Details

The interfaces must be rich in meaningful details, just like AutoServe or better.

Pay attention to:

- Information hierarchy.
- Consistent spacing.
- Typography.
- Icons.
- Cards.
- Tables.
- Status indicators.
- Badges.
- Filters.
- Search.
- Contextual actions.
- Charts.
- Tooltips.
- Dialogs.
- Dropdowns.
- Notifications.
- Loading skeletons.
- Empty states.
- Error states.
- Success feedback.

Avoid generic dashboard templates and basic CRUD-looking screens.

Every screen should feel like a carefully designed commercial product.

Do not add visual decoration without a usability purpose.

## 2.5 Separate Design Systems

Create an independent design system for each project.

Each design system must define:

- Color tokens.
- Typography.
- Font sizes and weights.
- Spacing scale.
- Border radius.
- Elevation and shadows.
- Component variants.
- Button styles.
- Input styles.
- Card styles.
- Table styles.
- Navigation styles.
- Status colors.
- Dialog styles.
- Light theme.
- Dark theme.

Document these decisions before implementing the complete UI.

## 2.6 Themes

Both applications must support:

- Light Mode.
- Dark Mode.
- System Mode.

Requirements:

- Persist the user's theme selection.
- Apply the selected theme consistently.
- Ensure smooth theme transitions.
- Give Dark Mode its own carefully designed visual hierarchy.
- Do not simply invert the Light Mode colors.
- Test every major screen in both themes.

## 2.7 Quality Benchmark

The final visual quality must be at least equal to AutoServe.

The target is:

**AutoServe-level design quality + more detailed, domain-specific interfaces + better usability.**

CargoPulse must look like a sophisticated logistics and enterprise operations platform.

AuraPOS must look like a premium, modern retail and point-of-sale product.

They must not look like recolored copies of each other.

---

# PART 3 — GLOBAL BILINGUAL REQUIREMENTS

These requirements are mandatory for both CargoPulse and AuraPOS.

## 3.1 Complete Arabic and English Support

Both applications must support two complete languages:

- Arabic (العربية).
- English.

This is not just a translation of a few screens.

The entire application must be bilingual, including:

- Login and registration.
- Dashboards.
- Navigation menus.
- All pages and screens.
- Buttons and actions.
- Forms and input labels.
- Validation messages.
- Error messages.
- Success messages.
- Notifications.
- Dialogs and confirmation messages.
- Tables and column headers.
- Filters and search interfaces.
- Reports and analytics.
- Charts and legends.
- Status labels.
- Empty states.
- Loading states.
- Settings.
- User profiles.
- Help and guidance messages.
- Receipts and printable documents.
- PDF reports and generated documents.
- Any user-facing text.

Never leave untranslated English text inside the Arabic interface, or untranslated Arabic text inside the English interface, except for appropriate technical terms, brand names, and user-generated content.

## 3.2 Arabic RTL and English LTR

Arabic must use a proper Right-to-Left (RTL) layout.

English must use a proper Left-to-Right (LTR) layout.

When switching languages, the entire interface must adapt correctly.

This includes:

- Navigation direction.
- Sidebar positioning.
- App bars and headers.
- Directional icons.
- Back and forward navigation.
- Alignment.
- Text direction.
- Form layouts.
- Tables.
- Pagination.
- Dialog positioning.
- Menus.
- Charts where applicable.
- Breadcrumbs.
- Spacing and margins.
- Animations and transitions.

Do not simply translate text while keeping the layout in the wrong direction.

Use native RTL/LTR support provided by the selected framework.

Avoid manually reversing every component when the framework already provides a correct directional system.

## 3.3 Language Switching

Provide an accessible language selector in the application settings.

Users must be able to switch between Arabic and English at any time.

Requirements:

- Save the selected language.
- Restore the selected language when reopening the application.
- Apply language changes consistently across the application.
- Avoid requiring logout to change languages.
- Ensure language switching does not reset user data or application state unnecessarily.
- Use Arabic as the default language for first-time users where appropriate, while allowing immediate switching to English.

## 3.4 Typography

Use appropriate fonts for each language.

Arabic typography must be professional, readable, and properly spaced.

English typography must maintain the same visual quality.

Ensure:

- Correct Arabic shaping.
- Proper letter joining.
- Appropriate line heights.
- Consistent font weights.
- Good readability on small screens.
- Proper alignment in mixed Arabic/English content.
- No clipped or overlapping text.

Select suitable Arabic and Latin fonts and include them in the design system.

## 3.5 Localization Beyond Translation

Implement proper localization for:

- Dates.
- Times.
- Number formatting.
- Currency formatting.
- Decimal separators.
- Thousands separators.
- Units of measurement.
- Phone number presentation.
- Calendar presentation where applicable.

Do not hardcode currency or assume that every organization uses the same currency.

Support configurable organization currency and locale settings.

Arabic language does not automatically mean a fixed currency.

## 3.6 Backend and Data Localization

Design the backend to support multilingual user-facing data where appropriate.

Examples:

- Product names.
- Product descriptions.
- Categories.
- Service descriptions.
- Notification templates.
- Receipt labels.
- Printable document labels.

Use an appropriate translation strategy for entities that genuinely require multilingual content.

Do not duplicate entire business records just to support another language.

Keep business identifiers and internal values language-independent.

Store stable status codes and translate their display labels in the application.

## 3.7 Bilingual Testing

Test both languages independently.

For every major screen, verify:

- Arabic RTL layout.
- English LTR layout.
- Correct translations.
- Correct alignment.
- Correct icons and directional behavior.
- No text overflow.
- No clipped buttons.
- No broken tables.
- No layout overlap.
- Correct date and number formatting.

A screen is not complete until it works correctly in both languages.

---

# PART 4 — PROJECT ONE: CARGOPULSE

## 4.1 Product Identity

**Name:** CargoPulse

**Description:** Enterprise Logistics, Warehouse & Supply Chain Management Platform.

**Mobile Platform:** Native Android.

**Primary Technologies:**

- Kotlin.
- Jetpack Compose.
- ASP.NET Core Web API.
- C#.
- PostgreSQL.

### Brand Direction

- Deep Navy: `#0A1128`
- Hi-Vis Orange: `#FF6B00`
- Metallic Gray.

Suggested logo concept:

A geometric 3D shipping box combined with a route arrow.

The final visual identity should feel professional, trustworthy, operational, and enterprise-oriented.

Use the AutoServe reference to refine the exact colors and visual relationships.

## 4.2 Backend Architecture

Use:

**Modular Monolith + Clean Architecture + Practical Domain-Driven Design + Domain Events.**

Do not start with microservices.

### Technology Stack

- ASP.NET Core Web API.
- C#.
- PostgreSQL.
- Entity Framework Core.
- Redis.
- SignalR.
- .NET Worker Services.
- Hangfire when background scheduling is required.
- RabbitMQ only when justified by real asynchronous messaging requirements.
- ASP.NET Core Identity.
- JWT Authentication.
- Refresh Token Rotation.
- S3-compatible object storage.
- Swagger / OpenAPI.
- Docker and Docker Compose.

### Architecture Requirements

Separate:

- Domain.
- Application.
- Infrastructure.
- API / Presentation.

Use feature-based modules inside the application.

Implement:

- Dependency Injection.
- Repository abstractions only where useful.
- Unit of Work where appropriate.
- Domain Events.
- Application Services.
- DTOs.
- Validation.
- Exception Handling.
- Structured Logging.
- Authorization Policies.
- API Versioning where appropriate.

Do not create unnecessary interfaces for every class.

## 4.3 Business Modules

Implement:

1. Identity & Authentication.
2. Tenants & Companies.
3. Warehouse Management.
4. Inventory Management.
5. Shipment Management.
6. Waybill Management.
7. Inbound Operations.
8. Dispatch & Sorting.
9. Fleet Management.
10. Driver Management.
11. GPS Tracking.
12. Route Management.
13. Billing & Shipping Fees.
14. COD Management.
15. Financial Reconciliation.
16. Notifications.
17. Audit Logs.
18. Reports & Analytics.

## 4.4 Multi-Tenancy

CargoPulse must support multiple logistics companies.

Each company must have isolated data and its own operational context.

Implement:

- Tenant registration.
- Tenant configuration.
- Tenant-specific users.
- Tenant-specific warehouses.
- Tenant-specific shipments.
- Tenant-specific reports.
- Tenant-specific settings.

Enforce tenant isolation on every relevant query and command.

Never trust a tenant ID supplied by the client without validating the authenticated user's access.

Prevent cross-tenant data access and IDOR vulnerabilities.

## 4.5 Warehouse Management

Implement a real warehouse management system.

Features:

- Multiple warehouses.
- Warehouse locations.
- Zones.
- Aisles.
- Racks.
- Shelves.
- Bins.
- Warehouse capacity.
- Inbound receiving.
- Putaway.
- Picking.
- Packing.
- Stock transfers.
- Cycle counting.
- Inventory adjustments.
- Warehouse activity history.

Each warehouse operation must be recorded.

## 4.6 Inventory Management

Implement:

- Inventory quantities.
- Inventory by warehouse.
- Inventory by location.
- Inventory movement ledger.
- Stock transfers.
- Stock adjustments.
- Damaged inventory.
- Reserved inventory.
- Available inventory.
- Inventory history.
- Low-stock alerts.
- Stock reconciliation.

Do not rely only on a mutable quantity field.

Maintain a reliable inventory movement history.

Ensure inventory changes are transactional and concurrency-safe.

## 4.7 Shipment Management

Implement the complete shipment lifecycle.

Suggested shipment states:

1. Created.
2. Received.
3. Sorted.
4. Stored.
5. In Transit.
6. Arrived at Destination Hub.
7. Out for Delivery.
8. Delivered.
9. Failed Delivery.
10. Returned.
11. Cancelled.

Enforce valid state transitions.

Do not allow arbitrary status changes.

Maintain a separate shipment event history containing:

- Event type.
- Previous status.
- New status.
- Actor.
- Timestamp.
- Location.
- Notes.
- Relevant metadata.

Every important shipment action must be auditable.

## 4.8 Waybill Management

Implement:

- Unique tracking number.
- Barcode.
- QR code.
- Sender information.
- Recipient information.
- Addresses.
- Shipment dimensions.
- Actual weight.
- Volumetric weight.
- Shipping fees.
- COD amount.
- Payment status.
- Shipment status.
- Label generation.
- Printable waybill.

Ensure generated tracking numbers are unique.

Support printable labels suitable for compatible thermal printers.

## 4.9 Dispatch & Sorting

Implement:

- Shipment sorting.
- Destination grouping.
- Dispatch batches.
- Driver assignment.
- Vehicle assignment.
- Vehicle capacity validation.
- Dispatch priorities.
- Route assignment.
- Dispatch manifests.
- Shipment loading confirmation.
- Departure and arrival records.

## 4.10 Fleet Management

Implement:

- Vehicles.
- Vehicle types.
- Vehicle capacity.
- Vehicle status.
- Driver assignment.
- Maintenance records.
- Operating expenses.
- Vehicle documents.
- Vehicle availability.
- Fleet reports.

## 4.11 Driver Management

Implement:

- Driver profiles.
- Driver accounts.
- Driver permissions.
- Assigned deliveries.
- Assigned routes.
- Delivery performance.
- Driver activity history.
- Driver settlement records.

## 4.12 GPS Tracking

Implement:

- Driver location updates.
- GPS coordinates.
- Location history.
- Shipment tracking.
- Route progress.
- Estimated arrival where reliable.
- Live operational updates through SignalR.

Consider Android background location restrictions, battery consumption, and permission requirements.

Do not claim continuous tracking if the operating system or user permissions prevent it.

## 4.13 Proof of Delivery

Implement Proof of Delivery containing:

- Recipient name.
- Recipient confirmation.
- Signature where supported.
- Delivery photo.
- GPS coordinates.
- Delivery timestamp.
- Delivery notes.

Store evidence securely.

## 4.14 Billing & COD

Implement:

- Shipping fees.
- COD amounts.
- Payment status.
- Cash collected by drivers.
- Driver settlements.
- Cash reconciliation.
- Expected cash.
- Actual cash.
- Cash differences.
- Invoices.
- Payment records.
- Financial reports.

Use C# `decimal` for monetary calculations.

Never use floating-point values for financial amounts.

Financial operations must be auditable and transactional.

## 4.15 Exceptions & Returns

Implement workflows for:

- Lost shipments.
- Damaged shipments.
- Delayed shipments.
- Rejected deliveries.
- Failed delivery attempts.
- Return requests.
- Return shipments.
- Exception resolution.

Track who handled each exception and when.

---

# PART 5 — CARGOPULSE ANDROID APPLICATION

## 5.1 Technology Stack

Build a native Android application using:

- Kotlin.
- Jetpack Compose.
- MVVM.
- Clean Architecture.
- Hilt.
- Room.
- Retrofit.
- OkHttp.
- WorkManager.
- CameraX.
- Google ML Kit where appropriate.
- Fused Location Provider.
- Kotlin Coroutines.
- StateFlow.

Use modern Android development practices.

## 5.2 Application Roles

Support role-based access:

- Admin.
- Warehouse Manager.
- Warehouse Employee.
- Dispatcher.
- Driver.

Use role-based navigation and permissions.

A single Android application may expose different interfaces depending on the authenticated user's role.

Separate Warehouse Mode and Driver Mode where that improves usability.

## 5.3 Warehouse Features

Implement screens and workflows for:

- Warehouse overview.
- Incoming shipments.
- Shipment receiving.
- Barcode scanning.
- Sorting.
- Putaway.
- Picking.
- Packing.
- Stock transfers.
- Inventory lookup.
- Cycle counting.
- Shipment details.
- Activity history.

## 5.4 Driver Features

Implement:

- Driver dashboard.
- Assigned deliveries.
- Route details.
- Navigation handoff.
- Shipment scanning.
- Pickup confirmation.
- Delivery confirmation.
- Proof of Delivery.
- Failed delivery reporting.
- COD collection.
- Driver settlements.
- Location sharing.
- Delivery history.

## 5.5 Hardware Integration

Design hardware integration through independent adapters/interfaces.

Support compatible devices where technically possible:

- USB barcode scanners.
- Bluetooth barcode scanners.
- Bluetooth weighing scales.
- ZPL-compatible label printers.
- ESC/POS printers where compatible.
- GPS hardware through Android location APIs.

Do not pretend all devices are universally compatible.

Document supported communication protocols and device-specific limitations.

Implement testable hardware abstractions.

If physical hardware is unavailable, distinguish implemented code from physically tested integration.

## 5.6 Offline-First Architecture

The application must continue operating during temporary internet interruptions.

Use Room as the local data source.

Implement:

- Local shipment data.
- Local operational records.
- Pending operations queue.
- UUID-based operation identifiers.
- Idempotency keys.
- WorkManager synchronization.
- Retry policies.
- Sync status.
- Conflict detection.
- Conflict resolution.
- Failed sync reporting.

Prevent duplicate shipment receiving, stock movements, and delivery confirmations.

Define which operations are allowed offline and which require server confirmation.

Never silently discard unsynchronized data.

## 5.7 CargoPulse Bilingual UI

The Android application must fully support Arabic and English.

Requirements:

- Arabic RTL.
- English LTR.
- Complete translation of every screen.
- Persistent language selection.
- Appropriate Arabic and English typography.
- Correct directional navigation.
- Localized dates, times, and numbers.
- Correct mixed-language content handling.

Test every major warehouse and driver workflow in both languages.

---

# PART 6 — PROJECT TWO: AURAPOS

Do not begin AuraPOS until CargoPulse has reached a verified functional milestone.

## 6.1 Product Identity

**Name:** AuraPOS

**Description:** Cloud-Based Point of Sale, Retail Inventory & Multi-Branch Management System.

**Mobile Platform:** Flutter.

**Backend:** Node.js + NestJS + TypeScript.

### Brand Direction

- Deep Violet: `#4F46E5`
- Mint Green: `#10B981`
- Clean White and Gray.

Suggested logo concept:

A soft digital energy ring combined with a POS screen or payment symbol.

The final visual identity should feel modern, premium, clean, friendly, and suitable for professional retail environments.

Use the AutoServe reference to refine the exact color palette and design quality.

## 6.2 Backend Architecture

Use:

**Modular Monolith + Clean Architecture + Practical Domain-Driven Design + Domain Events.**

### Technology Stack

- Node.js.
- NestJS.
- TypeScript.
- PostgreSQL.
- Prisma ORM.
- Redis.
- Socket.IO.
- BullMQ.
- JWT Authentication.
- Refresh Token Rotation.
- Class-validator or Zod — choose one consistent validation approach.
- Swagger / OpenAPI.
- S3-compatible storage.
- Docker.
- Docker Compose.

Do not introduce microservices prematurely.

## 6.3 Business Modules

Implement:

1. Identity & Authentication.
2. Tenants & Organizations.
3. Branch Management.
4. User & Permissions Management.
5. Product Catalog.
6. Product Variants.
7. Category Management.
8. Inventory Management.
9. Stock Ledger.
10. Sales Management.
11. POS Transactions.
12. Payments.
13. Cashier Shifts.
14. Purchasing.
15. Suppliers.
16. Customers & CRM.
17. Loyalty System.
18. Pricing & Promotions.
19. Financial Management.
20. Reports & Analytics.
21. Notifications.
22. Audit Logs.

## 6.4 Multi-Tenancy

AuraPOS must support multiple retail organizations.

Each organization may operate multiple branches.

Implement:

- Organization registration.
- Organization settings.
- Branch management.
- Branch-specific inventory.
- Branch-specific users.
- Branch-specific permissions.
- Branch-specific pricing where applicable.
- Consolidated organization reports.

Enforce secure tenant isolation on every query and command.

Never trust client-supplied organization or branch IDs without authorization checks.

## 6.5 Product Catalog

Implement:

- Products.
- Categories.
- Subcategories.
- Product variants.
- Product images.
- SKU.
- Barcode.
- Purchase price.
- Selling price.
- Tax.
- Units.
- Product descriptions.
- Product status.
- Product search.
- Product filters.

Support products with multiple variants, such as size and color.

## 6.6 Inventory Management

Implement:

- Inventory by branch.
- Multiple warehouses where applicable.
- Stock quantities.
- Stock reservations.
- Stock movements.
- Stock transfers.
- Stock adjustments.
- Damaged stock.
- Low-stock alerts.
- Batch tracking.
- Expiry dates.
- Serial numbers where applicable.
- Inventory valuation.
- Stock history.
- Inventory reconciliation.

Maintain a reliable stock ledger.

Inventory updates must be transactional and concurrency-safe.

## 6.7 POS Checkout

Implement a real Point of Sale workflow.

Features:

- Barcode scanning.
- Product search.
- Product selection.
- Cart management.
- Quantity updates.
- Item discounts.
- Cart discounts.
- Coupons.
- Tax calculation.
- Suspended transactions.
- Resume suspended transactions.
- Partial payments.
- Split payments.
- Cash payments.
- Card payments.
- Electronic payments through supported providers.
- Receipt generation.
- Receipt printing.
- Sales confirmation.
- Returns.
- Refunds.

Ensure completed sales are stored reliably.

Prevent duplicate sale submission.

## 6.8 Payment Processing

Create a clean payment provider abstraction.

Support payment methods based on actual available integrations.

Do not claim that a payment succeeded just because the local app created a sale.

Electronic payment confirmation must come from the payment provider.

Implement:

- Payment records.
- Payment statuses.
- Payment references.
- Provider callbacks/webhooks where supported.
- Idempotent payment confirmation.
- Refund workflows.
- Payment reconciliation.

Never store raw card numbers or sensitive payment credentials.

NFC/SoftPOS bank payments require a compatible approved payment provider and its compliance requirements.

Do not claim native bank card acceptance without a real provider integration.

## 6.9 Cashier Shifts

Implement:

- Shift opening.
- Opening cash balance.
- Cash in.
- Cash out.
- Sales by payment method.
- Expected cash.
- Actual cash.
- Shift closing.
- Cash differences.
- Shift history.
- Shift audit records.

Make financial discrepancies visible and traceable.

## 6.10 Purchasing & Suppliers

Implement:

- Supplier profiles.
- Purchase orders.
- Goods receiving.
- Supplier invoices.
- Supplier returns.
- Supplier balances.
- Supplier payments.
- Purchasing history.
- Purchase reports.

Receiving goods must update inventory through proper stock movements.

## 6.11 Multi-Branch Management

Implement:

- Multiple branches.
- Branch settings.
- Branch users.
- Branch permissions.
- Branch stock.
- Stock transfers.
- Branch pricing.
- Branch reports.
- Consolidated organization analytics.

## 6.12 Promotions & Pricing

Implement:

- Percentage discounts.
- Fixed discounts.
- Buy X Get Y.
- Bundle promotions.
- Coupons.
- Customer-specific offers.
- Scheduled promotions.
- Promotion eligibility rules.

Validate promotions on the server.

Never rely exclusively on client-side discount calculations.

## 6.13 CRM & Loyalty

Implement:

- Customer profiles.
- Contact details.
- Purchase history.
- Customer segmentation.
- Loyalty points.
- Loyalty tiers.
- Rewards.
- Customer activity.
- Customer analytics.

## 6.14 Financial Integrity

Financial operations must be reliable.

Implement:

- Immutable transaction history where appropriate.
- Refund and reversal transactions.
- Payment records.
- Cash reconciliation.
- Financial audit logs.
- Decimal-safe calculations.
- Transactional outbox where needed.

Never use JavaScript floating-point arithmetic for financial calculations.

Use an appropriate decimal library or safe monetary representation.

---

# PART 7 — AURAPOS FLUTTER APPLICATION

## 7.1 Technology Stack

Use:

- Flutter.
- Dart.
- Feature-First Architecture.
- Clean Architecture.
- Riverpod.
- GoRouter.
- Dio.
- Drift / SQLite.
- Freezed.
- json_serializable.
- Mobile Scanner.
- Hardware integration adapters.
- Custom offline synchronization engine.

Use a consistent, maintainable project structure.

## 7.2 Application Roles

Support:

- Organization Admin.
- Branch Manager.
- Cashier.
- Inventory Manager.
- Purchasing Officer.
- Accountant.

Implement role-based navigation and permissions.

## 7.3 Main Screens

Implement:

- Login.
- Organization selection where applicable.
- Branch selection.
- Dashboard.
- POS checkout.
- Product catalog.
- Product details.
- Inventory.
- Stock movements.
- Branch transfers.
- Sales history.
- Sale details.
- Returns and refunds.
- Cashier shifts.
- Purchasing.
- Suppliers.
- Customers.
- Loyalty.
- Reports.
- Settings.
- User management.

Each screen must support real business operations.

## 7.4 Hardware Integration

Implement adapters for compatible devices:

- Camera barcode scanning.
- Bluetooth barcode scanners.
- ESC/POS receipt printers.
- Compatible cash drawers connected through supported receipt printers.
- Compatible external hardware.
- Approved payment integrations where available.

Document device compatibility.

Do not claim a device integration is physically tested without testing it on real hardware.

## 7.5 Offline-First POS

The POS application must be able to continue selected operations during network interruptions.

Implement:

- Local product catalog.
- Local pricing data.
- Local cart.
- Pending sales.
- Local transaction IDs.
- UUID-based operations.
- Idempotency.
- Sync queue.
- Retry handling.
- Conflict detection.
- Conflict resolution.
- Sync status indicators.

Clearly define which operations are safe offline.

Electronic payment must not be treated as successful without provider confirmation.

Prevent duplicate sales during synchronization.

Do not silently discard local transactions.

## 7.6 AuraPOS Bilingual UI

The Flutter application must fully support Arabic and English.

Requirements:

- Arabic RTL.
- English LTR.
- Complete translation of every screen.
- Persistent language selection.
- Appropriate Arabic and English typography.
- Correct directional navigation.
- Localized dates, times, and numbers.
- Correct mixed-language content handling.

Test POS checkout, inventory, reports, and every major workflow in both languages.

---

# PART 8 — SHARED SECURITY & ENGINEERING REQUIREMENTS

Apply these requirements to both products.

## 8.1 Authentication

Implement:

- Secure password hashing.
- Login.
- Logout.
- JWT access tokens.
- Refresh token rotation.
- Refresh token revocation.
- Secure token storage on mobile.
- Session handling.
- Account and role validation.

## 8.2 Authorization

Implement:

- Role-Based Access Control.
- Permission-based authorization where appropriate.
- Server-side permission checks.
- Tenant isolation.
- Branch isolation.
- IDOR protection.

Do not assume hiding a UI button is sufficient authorization.

## 8.3 Data Integrity

Implement:

- Database transactions.
- Foreign keys.
- Unique constraints.
- Proper indexes.
- Concurrency handling.
- Idempotency.
- Audit records.
- Reliable financial operations.

Critical operations must be safe against duplicate requests and concurrent execution.

## 8.4 Observability

Implement:

- Structured logging.
- Centralized exception handling.
- Health checks.
- Correlation IDs.
- Useful error messages.
- Performance monitoring hooks.
- Background job logging.
- Audit logs.

## 8.5 Testing

Implement meaningful tests.

### Backend

- Unit tests.
- Integration tests.
- API tests.
- Authentication tests.
- Authorization tests.
- Tenant isolation tests.
- Business rule tests.
- Database transaction tests.
- Concurrency tests.
- Financial calculation tests.

### Mobile

- Unit tests.
- Widget/UI tests.
- Navigation tests.
- Local database tests.
- Offline synchronization tests.
- Error state tests.
- Critical workflow tests.

### End-to-End

Test the most important business flows.

CargoPulse examples:

- Receive shipment.
- Scan shipment.
- Store shipment.
- Dispatch shipment.
- Assign driver.
- Complete delivery.
- Capture Proof of Delivery.
- Collect COD.
- Reconcile driver settlement.

AuraPOS examples:

- Create product.
- Add inventory.
- Open cashier shift.
- Scan product.
- Complete sale.
- Record payment.
- Print receipt.
- Return item.
- Refund payment.
- Close shift.
- Reconcile cash.

Do not mark a workflow complete until its critical path has been tested.

---

# PART 9 — PERFORMANCE & SCALABILITY

Optimize based on actual needs.

Implement:

- Database indexes.
- Pagination.
- Filtering.
- Sorting.
- Efficient queries.
- Avoid N+1 queries.
- Caching where appropriate.
- Background processing.
- Efficient mobile API usage.
- Local caching.
- Appropriate image compression.
- Efficient synchronization.

Use Redis for caching or coordination where it provides real value.

Use SignalR for CargoPulse live updates where appropriate.

Use Socket.IO for AuraPOS real-time updates where appropriate.

Do not introduce Kafka, Kubernetes, or complex infrastructure without a clear requirement.

Docker Compose is sufficient for the initial deployment environment.

---

# PART 10 — UI/UX QUALITY REQUIREMENTS

These requirements apply to both products.

## 10.1 Professional Product Design

The interfaces must be:

- Modern.
- Premium.
- Clean.
- Detailed.
- Consistent.
- Responsive.
- Accessible.
- Easy to navigate.
- Appropriate for real business operations.

Follow the visual quality benchmark established by AutoServe.

## 10.2 Meaningful Information Density

Business applications must display useful information without becoming cluttered.

Use:

- Tables where appropriate.
- Cards where appropriate.
- Charts for meaningful analytics.
- Filters.
- Search.
- Sorting.
- Status indicators.
- Contextual actions.
- Detail views.
- Activity timelines.

Do not force every dataset into cards.

Use the most appropriate presentation for each business workflow.

## 10.3 User Feedback

Every important action must provide clear feedback.

Implement:

- Loading states.
- Skeleton loaders.
- Empty states.
- Error states.
- Success states.
- Confirmation dialogs.
- Validation messages.
- Toast notifications.
- Retry actions.

Destructive operations must require appropriate confirmation.

## 10.4 Animations

Use subtle and purposeful:

- Page transitions.
- Dialog transitions.
- Button feedback.
- Loading animations.
- Theme transitions.
- Micro-interactions.

Avoid excessive animation that affects performance or productivity.

## 10.5 Responsive Layout

CargoPulse:

- Prioritize high-density warehouse workflows.
- Ensure usability on different Android screen sizes.
- Make scanning and operational actions accessible.

AuraPOS:

- Prioritize tablet-first POS layouts.
- Support mobile layouts.
- Optimize checkout speed.
- Keep important actions easy to reach.

## 10.6 Bilingual Visual Quality

Arabic and English must have equal design quality.

Do not treat Arabic as a secondary translation.

Verify:

- Correct RTL/LTR layout.
- Proper typography.
- Correct text alignment.
- Consistent spacing.
- No clipping or overflow.
- Proper handling of numbers and mixed-language text.

The interface must remain polished in both languages and both themes.

---

# PART 11 — IMPLEMENTATION WORKFLOW

Follow this sequence.

## PHASE 1 — ENVIRONMENT INSPECTION

Before coding:

1. Inspect the workspace.
2. Identify the AutoServe project.
3. Study AutoServe's actual design implementation.
4. Inspect available SDKs and tools.
5. Check Android development requirements.
6. Check .NET SDK.
7. Check Flutter and Dart.
8. Check Node.js and package managers.
9. Check PostgreSQL and Docker availability.
10. Document environment limitations.

Produce an environment inspection report.

## PHASE 2 — ARCHITECTURE BLUEPRINT

For CargoPulse, produce:

- Business domain analysis.
- Actors and permissions.
- Use cases.
- Domain entities.
- Relationships.
- ERD.
- API contracts.
- Shipment state machine.
- Warehouse workflows.
- Inventory rules.
- COD workflows.
- Offline synchronization strategy.
- Hardware integration strategy.
- Folder structure.
- Security architecture.
- Test strategy.
- Architecture Decision Records (ADRs).
- Arabic/English localization architecture.

For AuraPOS, produce:

- Business domain analysis.
- Actors and permissions.
- Use cases.
- Domain entities.
- Relationships.
- ERD.
- API contracts.
- POS workflow.
- Sales state machine.
- Payment workflow.
- Inventory rules.
- Shift workflows.
- Offline synchronization strategy.
- Hardware integration strategy.
- Folder structure.
- Security architecture.
- Test strategy.
- Architecture Decision Records (ADRs).
- Arabic/English localization architecture.

Do not spend excessive time writing documents that do not lead to implementation.

## PHASE 3 — DESIGN SYSTEMS

Before implementing all UI screens:

1. Analyze AutoServe.
2. Extract its useful design principles.
3. Define CargoPulse's visual identity.
4. Define AuraPOS's visual identity.
5. Define color tokens.
6. Define typography.
7. Define spacing and elevation.
8. Define components.
9. Define Light and Dark themes.
10. Define Arabic RTL and English LTR behavior.

Create separate design system documentation for each project.

## PHASE 4 — INFRASTRUCTURE

For each project:

- Create project structure.
- Configure environment variables.
- Create Docker Compose.
- Configure PostgreSQL.
- Configure Redis.
- Implement database migrations.
- Configure logging.
- Implement health checks.
- Implement authentication.
- Implement authorization.
- Implement tenant isolation.
- Configure API documentation.

## PHASE 5 — CORE VERTICAL SLICES

### CargoPulse

Implement in this order:

1. Identity and Authentication.
2. Tenants and Companies.
3. Warehouse Management.
4. Inventory Management.
5. Shipment Management.
6. Waybill Management.
7. Inbound Operations.
8. Dispatch and Sorting.

Each slice must include:

- Database implementation.
- Backend business logic.
- API endpoints.
- Validation.
- Authorization.
- Error handling.
- Tests.
- Mobile integration.
- UI screens.
- Arabic and English translations.
- RTL and LTR verification.

Verify the slice before proceeding.

### AuraPOS

Implement in this order:

1. Identity and Authentication.
2. Organizations and Branches.
3. Product Catalog.
4. Inventory Management.
5. POS Checkout.
6. Sales Management.
7. Payments.

Each slice must include:

- Database implementation.
- Backend business logic.
- API endpoints.
- Validation.
- Authorization.
- Error handling.
- Tests.
- Flutter integration.
- UI screens.
- Arabic and English translations.
- RTL and LTR verification.

Verify the slice before proceeding.

## PHASE 6 — ADVANCED FEATURES

### CargoPulse

Implement:

1. Fleet Management.
2. Driver Management.
3. GPS Tracking.
4. Proof of Delivery.
5. Billing.
6. COD.
7. Financial Reconciliation.
8. Notifications.
9. Reports and Analytics.

### AuraPOS

Implement:

1. Cashier Shifts.
2. Payment Integrations.
3. Purchasing.
4. Suppliers.
5. Customers and CRM.
6. Loyalty.
7. Promotions.
8. Financial Management.
9. Reports and Analytics.

## PHASE 7 — MOBILE INTEGRATION

Complete:

- API integration.
- Local database.
- Offline operations.
- Sync engine.
- Retry logic.
- Error handling.
- Hardware adapters.
- Notifications.
- Permissions.
- Navigation.
- Theme persistence.
- Language persistence.
- RTL/LTR switching.
- Localized formatting.

## PHASE 8 — UI POLISH

Use the AutoServe design benchmark.

Finalize:

- Light theme.
- Dark theme.
- Arabic interface.
- English interface.
- RTL layouts.
- LTR layouts.
- Responsive screens.
- Typography.
- Color system.
- Animations.
- Micro-interactions.
- Loading states.
- Empty states.
- Error states.
- Charts.
- Tables.
- Accessibility.

Do not sacrifice usability for decoration.

## PHASE 9 — QUALITY ASSURANCE

Perform:

- Clean builds.
- Unit tests.
- Integration tests.
- API tests.
- Critical workflow tests.
- Database integrity tests.
- Tenant isolation tests.
- Offline synchronization tests.
- Error handling tests.
- Performance checks.
- Security checks.
- Arabic localization tests.
- English localization tests.
- RTL layout tests.
- LTR layout tests.
- Light theme tests.
- Dark theme tests.

Test on real devices when available.

If real hardware is unavailable, document that limitation.

## PHASE 10 — DOCUMENTATION & DEPLOYMENT

Create:

- README.
- Architecture documentation.
- ERD.
- Use case diagrams.
- API documentation.
- Database migration instructions.
- Environment variable examples.
- Docker instructions.
- Local development setup.
- Deployment instructions.
- Hardware integration guide.
- Offline synchronization guide.
- Localization guide.
- Known limitations report.

---

# PART 12 — DELIVERABLES

For each project, deliver:

1. Complete source code.
2. Mobile application source.
3. Backend API source.
4. Database schema.
5. Database migrations.
6. Docker configuration.
7. Environment example file.
8. API documentation.
9. Architecture documentation.
10. ERD.
11. Use case diagrams.
12. Automated tests.
13. Setup instructions.
14. Deployment instructions.
15. Hardware integration documentation.
16. Offline synchronization documentation.
17. Arabic localization.
18. English localization.
19. Correct RTL/LTR layouts.
20. Light and Dark themes.
21. Professional UI screens.
22. README.
23. Limitations report.

The projects must remain independent.

---

# PART 13 — KHAMSAT SERVICE LISTINGS

Only after both applications are genuinely implemented and tested, prepare two independent Khamsat service listings.

One listing for CargoPulse.

One listing for AuraPOS.

**ALL KHAMSAT CONTENT MUST BE WRITTEN IN ARABIC.**

Do not write the service listings in English.

Use natural, persuasive, professional Arabic suitable for Egyptian and Arab clients.

Keep product names and widely recognized technical terms in English when appropriate, such as:

- CargoPulse.
- AuraPOS.
- Flutter.
- Kotlin.
- ASP.NET Core.
- NestJS.
- API.
- POS.
- ERP.
- UI/UX.

However, the actual descriptions, explanations, selling points, and buyer instructions must be in Arabic.

## 13.1 Arabic Service Descriptions

For each project, prepare:

- Arabic service title.
- Arabic service description.
- Arabic introduction.
- Arabic feature list.
- Arabic explanations of each feature.
- Arabic benefits for the buyer.
- Arabic deliverables.
- Arabic scope limitations.
- Arabic paid upgrade descriptions.
- Arabic delivery time.
- Arabic pricing explanation.
- Exactly five relevant keywords.
- Arabic buyer requirements.
- Arabic instructions for the buyer.

The writing must be professional, convincing, clear, and easy to understand.

Avoid excessive technical jargon.

Explain technical features in a way that business owners can understand.

Do not exaggerate or advertise unimplemented features.

## 13.2 Feature List

Provide feature titles with concise Arabic explanations.

## 13.3 Portfolio Images

Use actual application screenshots.

Never present generated concept art as real application screenshots.

## 13.4 Deliverables and Scope

Clearly define:

- What is included.
- What is excluded.
- Whether source code is included.
- Whether backend/API is included.
- Which integrations are included.
- Which services require external credentials.

## 13.5 Pricing

Provide realistic pricing.

Do not sell an entire enterprise system for $5.

Define a reasonable base package and clearly scoped paid upgrades.

## 13.6 Delivery Time

Set realistic delivery timelines based on the actual service scope.

## 13.7 Keywords

Provide exactly five relevant Arabic keywords per listing where suitable.

## 13.8 Buyer Requirements

Explain what information the buyer must provide:

- Business type.
- Required workflows.
- Scope.
- Platforms.
- Brand identity.
- Integrations.
- Hardware requirements.

Never ask buyers to share passwords.

The final content must be ready for publication, subject to a final scope review.

---

# PART 14 — PROFESSIONAL ARABIC MARKETING IMAGES

After both products are implemented, create **10 professional marketing images** using image generation.

Create five images for CargoPulse and five for AuraPOS.

**All promotional images must use Arabic as their primary language.**

Keep official product names unchanged:

- CargoPulse.
- AuraPOS.

Use correct Arabic spelling, professional Arabic typography, proper RTL text alignment, and short persuasive headlines.

Do not generate random English text inside the promotional images.

Do not use broken Arabic letters, disconnected characters, misspellings, or incorrect RTL alignment.

Use actual application screenshots when showing real product interfaces.

If an image contains conceptual UI rather than an actual implemented screen, do not misrepresent it as a real screenshot.

If image generation cannot reliably render Arabic text, generate the visual composition with clear empty text areas and add the Arabic typography afterward using a reliable design or image-editing workflow.

Do not accept misspelled or distorted Arabic text as a final result.

## 14.1 CargoPulse Marketing Images

Create five images.

### Image 1 — Main Cover

Official brand name: CargoPulse.

Arabic headline:

"إدارة لوجستية ذكية"

Optional subtitle:

"منصة متكاملة لإدارة الشحن والمخازن والتوصيل"

Requirements:

- Deep Navy and orange visual identity.
- Smartphone showing an actual CargoPulse screen.
- Logistics and shipping elements.
- Premium commercial composition.
- Minimal Arabic text.

### Image 2 — Warehouse Management

Arabic headline:

"إدارة المخازن والمخزون"

Optional subtitle:

"تحكم كامل في الشحنات والمواقع وحركة المخزون"

Show actual warehouse-related application screens.

### Image 3 — Shipment Tracking

Arabic headline:

"تتبع الشحنات لحظياً"

Optional subtitle:

"تابع مسار الشحنات ومراحل التوصيل"

Show actual tracking functionality.

### Image 4 — Hardware Integration

Arabic headline:

"تكامل مع الأجهزة"

Optional subtitle:

"الماسحات الضوئية والطابعات والموازين المتوافقة"

Show:

- Barcode scanner.
- Thermal printer.
- Electronic weighing scale.
- CargoPulse mobile application.

### Image 5 — Professional Dashboard

Arabic headline:

"لوحة تحكم متكاملة"

Optional subtitle:

"تابع أداء العمليات والشحنات والمخازن"

Show the actual dashboard.

## 14.2 AuraPOS Marketing Images

Create five images.

### Image 1 — Main Cover

Official brand name: AuraPOS.

Arabic headline:

"نظام نقاط بيع وإدارة متكامل"

Optional subtitle:

"إدارة المبيعات والمخزون والفروع من مكان واحد"

Requirements:

- Violet and mint visual identity.
- Tablet or POS device.
- Actual AuraPOS screen.
- Premium retail composition.
- Minimal Arabic text.

### Image 2 — POS Checkout

Arabic headline:

"مبيعات أسرع وأسهل"

Optional subtitle:

"إدارة الفواتير والمنتجات والمدفوعات"

Show the actual checkout interface.

### Image 3 — Inventory Management

Arabic headline:

"إدارة ذكية للمخزون"

Optional subtitle:

"تابع المنتجات والكميات وحركة المخزون"

Show actual inventory screens.

### Image 4 — Sales & Analytics

Arabic headline:

"تقارير وتحليلات المبيعات"

Optional subtitle:

"تابع الأداء والإيرادات وحسابات الورديات"

Show actual analytics screens.

### Image 5 — Hardware Integration

Arabic headline:

"تكامل مع أجهزة نقاط البيع"

Optional subtitle:

"الطابعات والماسحات الضوئية والأدراج النقدية المتوافقة"

Show compatible hardware and the actual application.

## 14.3 Marketing Image Quality

All ten images must have:

- High-end commercial quality.
- Consistent project branding.
- Professional lighting.
- Clean composition.
- Appropriate color palette.
- Correct Arabic typography.
- Proper RTL text alignment.
- Minimal text.
- No random UI text.
- No fake logos.
- No watermarks.
- No distorted devices.
- No misleading feature claims.

The main cover must be the most attention-grabbing image in each set.

---

# PART 15 — FINAL REPORT

Produce a separate detailed final report for each project.

## 15.1 CargoPulse Report

Include:

1. Product overview.
2. Implemented features.
3. Backend architecture.
4. Technology stack.
5. Database structure.
6. Implemented API endpoints.
7. Android screens.
8. Hardware integration status.
9. Offline synchronization status.
10. Tests performed.
11. Security implementation.
12. Performance considerations.
13. Build status.
14. Arabic localization status.
15. English localization status.
16. RTL verification.
17. LTR verification.
18. Light theme verification.
19. Dark theme verification.
20. Known limitations.
21. Deployment instructions.
22. Khamsat listing in Arabic.
23. Deliverables.
24. Suggested price.
25. Suggested delivery timeline.
26. Five Arabic marketing images.

## 15.2 AuraPOS Report

Include:

1. Product overview.
2. Implemented features.
3. Backend architecture.
4. Technology stack.
5. Database structure.
6. Implemented API endpoints.
7. Flutter screens.
8. Hardware integration status.
9. Offline synchronization status.
10. Tests performed.
11. Security implementation.
12. Performance considerations.
13. Build status.
14. Arabic localization status.
15. English localization status.
16. RTL verification.
17. LTR verification.
18. Light theme verification.
19. Dark theme verification.
20. Known limitations.
21. Deployment instructions.
22. Khamsat listing in Arabic.
23. Deliverables.
24. Suggested price.
25. Suggested delivery timeline.
26. Five Arabic marketing images.

## 15.3 Feature Status Classification

Every major feature must be classified into one of these categories:

**1. Implemented & Tested**

The feature exists and has been verified through appropriate tests.

**2. Implemented but Not Physically Hardware-Tested**

The software integration exists, but physical hardware testing has not been performed.

**3. Requires External Credentials**

The implementation depends on external API credentials, provider approval, or configuration.

**4. Not Implemented**

The feature has not been implemented.

Be completely transparent.

Never classify an untested feature as tested.

Never claim an integration is functional merely because an interface or adapter exists.

---

# PART 16 — PROJECT MANAGEMENT & PROGRESS TRACKING

Maintain a clear progress tracker for each project.

Use a checklist or project tracking document.

Track:

- Architecture.
- Backend.
- Database.
- Mobile application.
- UI/UX.
- Authentication.
- Business modules.
- Offline synchronization.
- Hardware integrations.
- Arabic localization.
- English localization.
- RTL/LTR testing.
- Light/Dark themes.
- Testing.
- Documentation.
- Deployment.
- Marketing.

For each task, record:

- Status.
- What was implemented.
- Files changed.
- Tests performed.
- Test results.
- Remaining issues.
- Next task.

Do not mark entire modules complete because their folder structures exist.

A module is complete only when its actual functionality and critical tests are complete.

Keep architecture decisions documented.

When requirements change, update the relevant documentation.

---

# PART 17 — FINAL EXECUTION INSTRUCTIONS

Your task is to build two real, maintainable, commercial-grade software products.

## CargoPulse

- Native Android.
- Kotlin.
- Jetpack Compose.
- ASP.NET Core.
- C#.
- PostgreSQL.
- Arabic and English.
- RTL and LTR.

## AuraPOS

- Flutter.
- Dart.
- NestJS.
- TypeScript.
- PostgreSQL.
- Arabic and English.
- RTL and LTR.

Both must have:

- Professional, detailed UI/UX.
- AutoServe-inspired visual quality.
- Separate design identities.
- Calm and elegant color palettes.
- Rich and meaningful interface details.
- Light and Dark themes.
- Full bilingual support.
- Correct RTL/LTR layouts.
- Real backend integration.
- Real database persistence.
- Secure authentication and authorization.
- Reliable business workflows.
- Offline-first mobile capabilities where specified.
- Hardware integration architecture.
- Meaningful tests.
- Documentation.
- Deployment instructions.

After implementation:

- Prepare two Arabic Khamsat service listings.
- Create five Arabic CargoPulse marketing images.
- Create five Arabic AuraPOS marketing images.
- Produce detailed final reports.

## MOST IMPORTANT RULES

1. Start by inspecting the actual environment and existing files.
2. Find and study the real AutoServe project before designing either product.
3. Start with CargoPulse.
4. Complete and verify CargoPulse's functional core before starting AuraPOS.
5. Do not stop at architecture documents or planning.
6. Implement real functionality.
7. Test each vertical slice before proceeding.
8. Do not create fake functionality.
9. Do not claim unverified success.
10. Do not overwrite existing work without inspection.
11. Do not waste time creating unnecessary abstractions.
12. Prioritize business correctness, data integrity, security, and usability.
13. Maintain a clear progress tracker.
14. Clearly document all limitations and external dependencies.
15. Do not generate marketing images showing fake product screenshots.
16. Do not publish misleading Khamsat service descriptions.
17. Ensure both products are fully usable in Arabic and English.
18. Ensure Arabic RTL and English LTR are properly implemented and tested.
19. Write all Khamsat listings and marketing image text in Arabic.
20. Give Arabic and English interfaces equal visual and functional quality.

## BEGIN NOW

Start with:

**PHASE 1: ENVIRONMENT INSPECTION AND AUTOSERVE DESIGN ANALYSIS.**

After inspection, present a concise report containing:

- What you discovered in the workspace.
- The actual AutoServe design principles you identified.
- Available development tools and SDKs.
- Environment limitations.
- Proposed architecture for CargoPulse.
- Proposed architecture for AuraPOS.
- The separate visual direction for both products.
- Arabic/English localization strategy.
- The implementation sequence.

Then proceed with implementation.

Do not stop after presenting the report unless a genuine technical blocker requires my decision.

Do not attempt to complete everything in one uncontrolled batch.

Work in verified milestones, preserve existing work, and maintain a progress tracker.

The final goal is not two impressive-looking demos.

The final goal is:

**Two real, bilingual, professionally designed software products that can be built, tested, demonstrated, maintained, deployed, and offered as professional software services — with two Arabic Khamsat listings and ten professional Arabic marketing images.**