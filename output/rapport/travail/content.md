# DECLARATION
I, AKILIMALI SAFARI PIERRE, declare that this dissertation entitled “Design and Implementation of a Geolocation Based Rental Platform with Host Management and Secure Reservations: A Case Study of Gisenyi, Rwanda” is submitted as my work for academic examination. The software, technical sources and supporting documentation used in the study are identified in the references. I accept responsibility for reviewing the content and acknowledging assistance in accordance with institutional requirements.

Student’s name: AKILIMALI SAFARI PIERRE

Signature: ____________________________

Date: ____________________________
# APPROVAL
This dissertation is presented for examination under the supervision indicated below. The supervisor’s signature records formal approval of the submitted work.

Supervisor’s name: MARCELLIN HABARUGIRA NZAYISENGA

Signature: ____________________________

Date: ____________________________
# DEDICATION
To my family and to those who support my education, I dedicate this work with gratitude. May the practical knowledge developed through this project contribute to useful and accessible digital services for our communities.
# ACKNOWLEDGEMENT
I express my gratitude to Kigali Independent University, Gisenyi Campus, and to the School of Science and Technology for the academic setting in which this dissertation is presented.

I acknowledge my supervisor, MARCELLIN HABARUGIRA NZAYISENGA, and the academic staff of the Department of Computer Science. I also thank my family and those who have supported my studies.

The implementation benefits from open-source software and the technical documentation of React, React Native, Expo, Supabase, PostgreSQL and the other technologies identified in this dissertation. Their contributions are acknowledged in the references.
# TABLE OF CONTENTS
{{TOC}}
# LIST OF TABLES
{{TABLELIST}}
# LIST OF FIGURES
{{FIGURELIST}}
# ABBREVIATIONS AND ACRONYMS
AAL — Authenticator Assurance Level
API — Application Programming Interface
CI — Continuous Integration
DFD — Data Flow Diagram
EAS — Expo Application Services
HTTP — Hypertext Transfer Protocol
JWT — JSON Web Token
KYC — Know Your Customer
MFA — Multi-Factor Authentication
RLS — Row-Level Security
RPC — Remote Procedure Call
RWF — Rwandan Franc
SDK — Software Development Kit
SQL — Structured Query Language
TAM — Technology Acceptance Model
TOTP — Time-Based One-Time Password
UI — User Interface
UML — Unified Modeling Language
UUID — Universally Unique Identifier
# ABSTRACT
LocaMap is a mobile and web rental platform designed around the housing-search and property-management needs of Gisenyi, Rwanda. The project brings together location-based discovery, structured property listings, host verification, reservation requests, messaging and administrative moderation. Its central engineering problem is to keep the information shown to tenants consistent with decisions made by hosts while protecting private accounts, identity documents and conversations.

The implementation uses React Native and Expo for the main application, TypeScript for application logic, Zustand for client state, and Supabase for authentication and PostgreSQL-backed persistence. Sensitive operations are enforced through database functions, row-level security policies and authenticated Edge Functions. Property photographs and identity documents follow distinct public and private Cloudflare R2 storage paths. A separate React and Vite administration interface supports moderated publication, support, editorial content and role-based operational management. Four language catalogues cover English, French, Kinyarwanda and Swahili.

The study adopts an artifact-centred engineering approach, combining requirements analysis, source-code inspection, relational modelling and reproducible local verification. At the checkpoint of 3 November 2026, 220 application tests, eight administration tests, 58 business-security checks and 39 administration-security checks passed. TypeScript checks also completed successfully. These findings support the tested local behaviours; they do not establish field adoption, production capacity or unrestricted correctness across hosted services and native devices.

LocaMap implements a request-and-approval reservation workflow. Prices are calculated on the server from calendar overrides or the monthly rent divided by thirty, and the deposit is reported separately. The application does not collect payments. The main contribution is a coherent local rental workflow in which location, publication control, communication and reservation integrity are integrated. Further work should prioritise native-device acceptance testing, operational recovery, validated local content and measured user evaluation before broader deployment.

Keywords: rental platform, geolocation, Gisenyi, React Native, Supabase, reservation integrity, host management.
# CHAPTER ONE GENERAL INTRODUCTION
## 1.1 Introduction to the Study
Finding accommodation requires more than identifying a quoted price. A prospective tenant needs to understand where a property is located, whether its characteristics meet the intended use, whether the host can be contacted and whether the requested period is available. A property owner needs a manageable way to describe the accommodation, respond to enquiries and prevent incompatible commitments. These needs form the basis of LocaMap.

This dissertation presents the design and implementation of a geolocation-based rental platform for Gisenyi, Rwanda. The application combines a public discovery experience with authenticated tenant and host services. A separate administration application controls sensitive operational decisions. The work concerns the relationship between an accessible user interface and a reliable server-side representation of properties, people and stays.

The resulting system is a software artifact rather than evidence of a completed population study. The engineering evaluation examines implemented behaviours, automated tests and dated project acceptance records. Claims about reduced search time, market adoption or improved rental income require a field study and are treated as questions for later evaluation.
## 1.2 Background of the Study
Rental information may be communicated through personal contacts, signs, social networks or direct conversations with owners. Such channels can communicate useful opportunities, but they do not inherently provide a shared structure for location, price periods, availability and reservation status. The project addresses fragmentation of those information elements. This is a design motivation, not a measured estimate of how all residents of Gisenyi search for housing.

Location is particularly relevant to accommodation decisions. A low quoted rent has limited meaning if the property is too far from the tenant’s activities or if the address is ambiguous. A map places alternatives in a common spatial context. However, a map cannot independently verify ownership, building quality or the accuracy of a host’s description. LocaMap therefore combines coordinates with photographs, descriptive fields, host review and user communication.

The product specification identifies tenants, local residents and travellers as the demand side, and property owners or managers as the supply side. New listings use the Rwandan franc and a monthly reference rent. Language catalogues include French, English, Kinyarwanda and Swahili. These are concrete choices intended to support the regional context; their usability and linguistic quality still require assessment with intended users (LocaMap Project, 2026a).

Modern frameworks allow much interface code to be shared across mobile and web environments. Nevertheless, platform differences remain significant. LocaMap uses Apple Maps on iOS, Google Maps on Android and MapLibre with TomTom on the web. Authentication return links, keyboards and device permissions also differ. The goal is shared business meaning across platforms, with platform-specific implementations where required.
## 1.3 Statement of the Problem
The problem is to organise rental discovery and host operations around a consistent and trustworthy set of records. A listing must describe an offer with a clear location and rent period. A reservation request must refer to that offer, use an authoritative price and remain subject to the correct host’s decision. A conversation must remain private to authorised participants. Publication and identity verification must not be granted by an untrusted client.

If these requirements are implemented only as interface checks, they can be bypassed by direct requests or become inconsistent across devices. A modified client could submit a lower total price, request another conversation or attempt to publish an unreviewed property. Concurrent host decisions could conflict with the calendar if the underlying updates are not coordinated.

LocaMap addresses this problem through structured records and server-enforced rules. Its purpose is informed discovery and controlled coordination of a stay. It does not replace a property inspection, legal rental agreement or payment arrangement between the parties. The research problem is bounded to the design and evaluation of this digital coordination system.
## 1.4 Objectives of the Study
### 1.4.1 General Objective
To design and implement a geolocation-based rental platform that enables tenants to discover accommodation and hosts to manage listings, communication and reservation requests in Gisenyi, Rwanda, with server-enforced access and integrity controls.
### 1.4.2 Specific Objectives
The first objective is to organise property discovery through structured descriptions, monthly prices, coordinates, filtering and favourites. The second is to support authenticated profiles, host applications and moderated publication. The third is to implement reservation quotation, submission, approval, rejection, cancellation and completion while maintaining calendar consistency.

The fourth objective is to provide private messaging, application notifications and reviews associated with eligible stays. The fifth is to provide host and administrative workspaces, including delegated calendar access, support and content management. The final objective is to verify critical behaviours through automated tests and identify the boundaries of the resulting evidence.
## 1.5 Research Questions
How can a shared mobile and web application combine property location, rental characteristics and price information in a useful discovery process?

How can the system distinguish public information from private account, document and conversation data?

How can reservation amounts and status transitions be enforced consistently when clients are untrusted and multiple actions can affect one property?

How can hosts, delegated collaborators and administrators receive sufficient operational capabilities without unrestricted access?

Which behaviours are supported by reproducible tests, and which require further hosted, native-device or user evaluation?
## 1.6 Scope of the Study
### 1.6.1 Content Scope
The scope includes accounts, host verification, listings, photographs, maps, favourites, reservations, calendars, messaging, reviews, support, local guides, legal consent, host resources, referral records and administration. Each feature is discussed at the level demonstrated by its code and tests. A database field does not by itself establish a completed operational service.
### 1.6.2 Geographical Scope
The target context is Gisenyi in Rwanda. The database defaults new properties to Gisenyi and Rwanda, and the product description identifies this market. Coordinates can represent other locations, but the dissertation does not claim an evaluated nationwide deployment. Expansion would require relevant content, operational arrangements and user evaluation in each additional area.
### 1.6.3 Time Scope
The academic context is the 2025–2026 year. Repository documents cover development and acceptance activities in June, September and October 2026. This dissertation records the source state and local verification examined on 3 November 2026. These dates distinguish the present verification from earlier reports; they are not a reconstructed record of daily research activity.
### 1.6.4 Technical Scope
The principal client uses Expo, React Native and TypeScript, with React Navigation and Zustand. Supabase supplies authentication and database access. PostgreSQL functions enforce sensitive business operations, while Edge Functions mediate storage, account operations and administration. The operator interface uses React and Vite. Integrated payments, refunds and operational push or SMS delivery are outside the implemented service scope.
## 1.7 Research Methodology
### 1.7.1 Research Design
An artifact-centred software-engineering approach is used. Requirements are expressed as behaviours and invariants, the implementation is modelled using actors, activities, sequences and data relationships, and verification checks selected properties. This reflects the distinction between designing an artifact and empirically evaluating its effects in use (Hevner et al., 2004).

The analysis separates behaviour visible in source code, behaviour reproduced by local tests, behaviour described in dated acceptance records, and proposed future evaluation. This prevents an isolated test from being presented as proof of a hosted deployment or broad user acceptance.
### 1.7.2 Data Collection Methods
Technical evidence consists of source files, SQL migrations, Edge Functions, package manifests, tests and repository documentation. Existing screenshots illustrate the interfaces. These materials describe the system and its verification history; they are not a dataset of residents, tenants or landlords.

No newly conducted interviews or survey responses are reported. An interview guide and questionnaire are included for later evaluation. No sample size, response distribution or improvement percentage is invented. A field study should document recruitment, consent, dates, sample characteristics and analysis before its findings are incorporated.
### 1.7.3 Software Development Methodology
The records show iterative implementation, correction and acceptance work. The dissertation describes this as incremental development: interface and service code express a feature, backend rules enforce its constraints, and regressions are tested. It does not assume undocumented sprint lengths or a formal Agile process throughout.

The host workspace illustrates this progression. Dated records describe dedicated booking decisions, five-tab navigation, a staged listing form, calendar protection and conversation draft preservation. Source and tests corroborate these behaviours. Incremental verification matters because interface changes can otherwise break a correct server workflow.
### 1.7.4 Development Tools and Technologies
{{TECH_TABLE}}
### 1.7.5 System Testing
Testing combines TypeScript checks, Vitest suites and PostgreSQL-compatible PGlite security tests. Application tests exercise service mapping, state handling, search, quotations, authentication links, image preparation and host flows. SQL tests execute policies, functions and triggers against isolated fixtures. Administration tests check validation and mutation handling.

Earlier browser and staging exercises are labelled by date. Tests on native devices, production-volume load, live service recovery and actual user acceptance remain separate tasks. A compiled JavaScript bundle is not a signed mobile binary, and a browser at mobile width is not equivalent to a phone.
## 1.8 Significance of the Study
### 1.8.1 Personal and Practical Interest
The project develops competence in requirements analysis, relational modelling, mobile interfaces, authentication and testable business rules. Its tenant-facing contribution is to place discovery, contact and reservation status in one workflow. Its host-facing contribution is to organise listings, dates and requests without maintaining each record independently.
### 1.8.2 Institutional Interest
For Kigali Independent University, the work connects analysis, design, implementation and verification. It supports discussion of how an interface relates to database constraints, how evidence should be reported and how a student project can document its operational boundaries responsibly.
### 1.8.3 Public and Research Interest
The service could make rental information easier to inspect and compare in its target context. Whether it reduces search effort or increases trust must be measured. For researchers and students, the contribution is the documented integration of location, moderated publication, server-calculated prices and role-sensitive workflows.
## 1.9 Limitations of the Study
The study does not establish market adoption or statistically measured usability. Four language catalogues require human review, and local guides require editorial verification. Listing coordinates require operational checks; a map alone cannot establish physical accuracy or legal ownership.

Technical limitations include no integrated payment collection, remaining native-device acceptance work and reliance on external authentication, storage and cartographic services. Local database tests do not reproduce all hosted Supabase, GoTrue, R2 or Realtime behaviour. Some documentation predates administration, so the analysis prioritises implemented code and newer records.
## 1.10 Time Frame
{{TIMELINE_TABLE}}
The timeline identifies dated milestones rather than invented effort estimates. A future evaluation should allocate time to recruitment, controlled tasks, analysis, native-device checks and operational recovery. Its duration should follow an agreed scope.
## 1.11 Organization of the Dissertation
Chapter One establishes the problem, objectives, scope and method. Chapter Two reviews concepts and theoretical perspectives. Chapter Three presents analysis, architecture, behavioural models and the dictionary. Chapter Four explains implementation and verification. Conclusions assess the contribution and priorities. Appendices provide evaluation instruments, code and a schema inventory, followed by references.
# CHAPTER TWO LITERATURE REVIEW
## 2.0 Introduction
The review explains ideas required to understand a rental platform. It combines established work on information, technology acceptance and platform trust with technical documentation. The purpose is to inform design decisions, not to claim that every theory has been empirically validated for LocaMap’s users.
## 2.1 Definition of Key Concepts
### 2.1.1 Digital Rental Marketplace
A digital rental marketplace connects accommodation providers with prospective occupants. Its core records describe properties, people, availability and requests. Discovery and coordination can exist independently of payment processing. LocaMap belongs to this category because it links tenants and hosts around properties and dates without collecting payments.
### 2.1.2 Geolocation and Map Based Discovery
Geolocation represents a position using coordinates, usually latitude and longitude. In a rental system, these support map display and geographical filtering. LocaMap stores them with each property and can constrain search by map bounds. This differs from continuously tracking a tenant or proving a listing was physically inspected.
### 2.1.3 Cross Platform Application
A cross-platform application shares code across execution environments. React Native provides native interface components, while Expo supports configuration and delivery. Web support adds a browser deployment, but maps, links and permissions remain platform-dependent. Shared source reduces duplication without eliminating device-specific testing.
### 2.1.4 Reservation Request
A reservation request records a tenant’s proposed stay and the host’s decision process. It includes dates, guest count, price, currency and status. A pending request is not an approved stay. LocaMap controls creation and transitions on the server so that a client cannot independently convert a request into a confirmed commitment.
### 2.1.5 Host Verification and Moderation
Verification is a review of information submitted by an accommodation provider. Moderation is a controlled decision to publish, return or suspend content. Verification supports accountability, but a badge should not imply an unlimited guarantee about a property or future conduct. Submitted evidence and formal approval remain distinct records and actions.
### 2.1.6 Tenant and Host
A tenant, represented as a guest in several fields, searches for properties, communicates and submits requests. A host manages listings and responds to requests. One account can participate in different experiences, while server permissions determine its allowed operations. Administrative roles form a separate operational responsibility.
### 2.1.7 Row Level Security and Remote Procedure Calls
Row-level security restricts which rows a role may read or change. PostgreSQL evaluates policies during database access. RPC functions validate inputs, derive identity, lock records and commit related changes. LocaMap combines these mechanisms because visibility and business transitions need complementary controls (PostgreSQL Global Development Group, n.d.).
## 2.2 Theoretical Literature
### 2.2.1 Technology Acceptance Model
Davis (1989) links perceived usefulness and perceived ease of use to technology acceptance. For LocaMap, usefulness concerns finding relevant accommodation or managing a property. Ease of use concerns the effort involved in searching, interpreting prices, selecting dates or responding to a request.

These constructs suggest evaluation questions rather than automatic conclusions. Fewer steps do not necessarily improve understanding. A field study should observe completion and ask about clarity, confidence and effort. The product aspiration that tenants find and contact a property quickly is a target, not a measured result.
### 2.2.2 Information Asymmetry
Akerlof (1970) explains how unequal information about quality can affect market participation. A host may know more about a property than a tenant. Descriptions, photographs, location, reviews and communication can reduce uncertainty, but they do not remove the need for judgement and independent verification.

LocaMap makes these evidence types available together. Moderation restricts what becomes public, and verified-stay reviews connect feedback to a record. These mechanisms organise information and accountability. They do not demonstrate that every listing is accurate or that fraud has been eliminated.
### 2.2.3 Diffusion of Innovations
Rogers (2003) describes adoption through factors including relative advantage, compatibility and complexity. A rental application may be easier to adopt if it fits familiar communication and payment practices. LocaMap’s direct communication and absence of compulsory in-app payment can be understood in that context.

Compatibility also depends on language, devices, data costs and support. Translation catalogues and network safeguards are relevant responses, but acceptance must be measured with users. The theory guides investigation rather than substituting for local evidence.
### 2.2.4 Relevance of the Framework
The perspectives connect usefulness, uncertainty and adoption conditions. They motivate relevant information, understandable status and proportionate technical demands. They also identify limits: correctness does not establish trust, and available features do not establish adoption.
## 2.3 Empirical Literature Review
### 2.3.1 Trust in Digital Marketplaces
Pavlou and Gefen (2004) examine institution-based trust in online marketplaces. Their work is relevant to mechanisms that support confidence beyond a seller’s promises. In LocaMap, host review, publication decisions and auditable administration address comparable design concerns. The cited research does not evaluate LocaMap or Gisenyi.

Trust should be supported by understandable procedures. A tenant should know what approval means, and an operator should record reasons for decisions. Controls are most useful when their user-facing meaning corresponds to the checks actually performed.
### 2.3.2 Reputation and Review Systems
Resnick et al. (2000) discuss reputation systems for aggregating experience in online interactions. A rental review is more informative when its context is known. LocaMap links verified feedback to eligible stays and prevents the client from awarding itself verification.

This addresses provenance, not all bias. Reviews may still be unrepresentative or influenced by expectations. A future study should examine how tenants interpret ratings and what explanatory information they require alongside them.
### 2.3.3 Accommodation Platforms and Market Effects
Zervas, Proserpio and Byers (2017) examine Airbnb’s impact on hotels in a specific empirical setting. Their work illustrates that market-effect claims require data and a defined method. It cannot establish the size or direction of LocaMap’s effects in Rwanda.

A future impact study would need a comparison, time period and dataset. The present dissertation reports construction and verification rather than increased income, lower rents or changes in the local accommodation market.
### 2.3.4 Implications for Local Evaluation
The reviewed research supports the relevance of trust, information and adoption while leaving local evaluation open. Users should complete realistic tasks with representative devices and network conditions. Interviews can identify terminology problems, while observation can show whether participants reach the correct outcome.

Completion and satisfaction should be distinguished. Someone may submit a request but misunderstand that host approval is pending. Such a misunderstanding matters even if the interface produces no software error.
## 2.4 Review of Existing Systems
### 2.4.1 Airbnb
Airbnb provides a reference category for accommodation discovery, host presentation, dates and feedback. Its scale and business model differ from a local student project. LocaMap adopts the general structured-property and host-guest workflow, while its implemented reservation model does not collect payment.
### 2.4.2 Booking Platforms
Commercial booking platforms illustrate the importance of availability, filters and clear conditions. Services and policies vary. The comparison therefore concerns design patterns, without unsupported assertions that competing services lack a feature or cannot operate locally.
### 2.4.3 Social Marketplace Listings
Social listings can connect a person to an offer and publisher. LocaMap’s design issue is the relationship between conversation and structured records. Property, calendar and booking records retain a common reference across discovery and follow-up. This does not assume identical capabilities across all social platforms.
### 2.4.4 Direct Messaging and Informal Referrals
Direct messages allow flexible negotiation but may require participants to track dates and decisions manually. LocaMap retains messaging and associates it with property or reservation context. Its intended benefit is continuity of information rather than replacement of personal communication.
### 2.4.5 Comparative Design Analysis
{{COMPARISON_TABLE}}
The comparison identifies priorities rather than a verified ranking of commercial products. Local market share, fees and current availability would require a separate investigation.
## 2.5 Research Gap
The gap addressed is the implementation and documentation of a locally oriented workflow combining maps, host moderation, reservations and operational management. Its relevance lies in their relationship. A map without reliable availability is incomplete, and a reservation form without server enforcement cannot protect the recorded request.

The contribution is not the invention of digital booking or proof that no alternative exists. It is a specific engineering artifact with traceable decisions and reproducible tests. Actual usefulness and acceptance among Gisenyi tenants and hosts remain topics for field evaluation.
# CHAPTER THREE SYSTEM ANALYSIS AND DESIGN
## 3.1 Introduction
This chapter translates objectives into actors, requirements, processes and persistent records. The models include administration, which was introduced after some earlier summaries. UML-style diagrams explain the design; SQL migrations remain the authority for the physical schema.
## 3.2 Analysis of the Current System
The baseline is a rental search coordinated through separate advertisements, direct contacts and manually maintained availability. It is a problem model, not an observational survey. It cannot establish how frequently each difficulty occurs in Gisenyi.

A prospective tenant may receive location, rent, photographs and availability through different exchanges. A host may repeat answers and remember accepted dates independently. The challenge is to preserve a common state that both parties can interpret without disclosing information unrelated to their interaction.
### 3.2.1 Problems Addressed by the Proposed System
The problems are fragmented property information; ambiguity between enquiries, requests and approved stays; inconsistent availability when actions concern the same dates; and moderation without unrestricted access to private documents or messages. These lead to structured fields, explicit states, transactional operations and restricted administrative roles.

Authentication alone is insufficient. A valid user must still be prevented from reading another person’s private records or approving another host’s request. Authority therefore depends on the relationship between the actor, the record and the proposed operation.
## 3.3 Analysis of the New System
### 3.3.1 Overview of the Proposed System
The main application serves discovery, tenant accounts and host operations. Screens call hooks, stores and service functions. Services use Supabase access methods, SQL RPC functions or authenticated Edge Functions. The separate administration application calls a private API with stronger authentication and role checks.

The trust boundary lies between client and server. A screen validates input for convenience, but the server decides identity, record access and allowed changes. A client-provided total or role cannot be accepted as authority.
### 3.3.2 Functional Requirements
{{REQUIREMENTS_TABLE}}
### 3.3.3 Nonfunctional Requirements
Confidentiality requires private profiles, conversations and documents to remain within their authorised context. Integrity requires server-derived booking participants and amounts, valid transitions and coordinated calendar updates. Accountability requires sensitive decisions to identify an actor and produce an audit event.

Usability requires readable navigation, recoverable errors and understandable pending states. Responsiveness includes bounded requests and image preparation. Maintainability depends on types, migrations, tests and separated presentation and services. Availability depends partly on hosted providers and must be measured through monitoring.
### 3.3.4 Functional Architecture
{{FIG:architecture|Figure 3.1 Functional architecture of LocaMap}}
Ordinary access uses Supabase and its database policies; it does not all pass through a custom Edge Function. Functions handle upload authorisation, export, deletion and administration. The modules in src/services/api are client-side facades, not a second NestJS or Express backend.
### 3.3.5 Methodological Approach
The analysis begins with actors and outcomes, then identifies required data and authority. Behavioural models show request progression. The relational model identifies entities and keys. Tests target rules whose violation would cause incorrect access or inconsistent state.

Object-oriented notation is a communication tool. The physical design is relational and the TypeScript application uses functions, hooks, components and stores. There is no assumed one-to-one mapping between every diagram class and a runtime class.
## 3.4 Object Oriented System Design
### 3.4.1 Use Case Model
{{FIG:usecases|Figure 3.2 Actors and principal use cases}}
{{ACTORS_TABLE}}
A visitor inspects public information. An authenticated tenant saves properties, requests stays and communicates privately. A host manages owned listings and their requests subject to access conditions. A co-host receives supported delegated capabilities. Administrative role names belong to the operator system and do not mean ordinary property ownership.
### 3.4.2 Activity Diagram for Publication
{{FIG:activity|Figure 3.3 Listing publication activity}}
The workflow supports incomplete private drafts. Review submission requires necessary details, and public activation is an administrative decision. Editing an active property can return it to review. Archiving an unfinished draft does not make it publishable: positive-rent and completeness rules still apply to active and submitted listings.
### 3.4.3 Sequence Diagram for Reservation
{{FIG:sequence|Figure 3.4 Reservation quotation and approval sequence}}
The client requests a quote. On submission, the server derives the tenant from authentication and the host from the property, recomputes the amount and checks the expected total when supplied. An identical pending request can be returned instead of duplicated. Approval validates the actor and protects dates against incompatible stays.

Arrival is included and departure is excluded from occupied nights. This allows a departure and subsequent arrival to share a date without counting an extra night. The convention must remain consistent across quotation, statistics, filters and calendar rendering.
### 3.4.4 Domain Class and Relationship Diagram
{{FIG:domain|Figure 3.5 Core rental domain relationships}}
Profiles connect to properties through owner_id and to bookings through guest_id and host_id. A property has images, calendar entries, bookings and reviews. Conversations have participants and messages; the participant relation resolves a many-to-many association. The appendix inventories supporting and administrative tables beyond this core diagram.
### 3.4.5 State and Permission Rules
{{STATES_TABLE}}
Administration exposes bookings in read-only form. It does not provide a financial override or arbitrary reservation rewriting facility. Host decisions use the rental business functions. This keeps the lifecycle tied to a consistent set of rules.
## 3.5 Data Dictionary
The dictionary describes core entities. UUID values identify records and foreign keys; date fields represent stay boundaries and calendar dates; timestamptz fields record events. The final schema is the ordered result of migrations 001 through 007. Later migrations add fields, policies and operational tables, so the initial migration alone is insufficient.

The main dictionary selects fields important to the workflows. Appendix D provides a wider table and field inventory with source migrations. A currency preference or payout table is not evidence of an operational conversion or payment service.
{{CORE_DICTIONARY}}
## 3.6 Data Integrity and Access Design
The profiles table holds private contacts, while public_profiles exposes a narrower projection. Public discovery is limited to appropriate published information. Favourites and personal records are account-scoped. Conversation access depends on participation rather than knowledge of a UUID.

Sensitive functions use authentication and transactional validation. Booking creation does not trust a supplied guest, host or amount. Administrative SQL functions are service-role-only and are called through an Edge Function that validates the token and assurance level. Each operation rechecks current membership and suspension.

For administrative mutations, expectedVersion detects stale decisions and requestId identifies repeated intentions. Mutation, request record and audit event commit together. A replay can return the original result; reuse for another intention is rejected. These mechanisms address different failure modes.
## 3.7 Storage and Privacy Design
Photographs are intended for public presentation; identity documents are not. The design separates public and private R2 buckets. Uploads are authorised, transferred and finalised after validation. A storage key alone does not make a document eligible for review.

Document access is restricted to the exact dossier and journalled before a signed URL is returned. Reported conversations form a restricted moderation context. Operators cannot browse ordinary messages freely, and resolving a report restricts later access to the captured historical context.

Export and deletion are server operations. Deletion checks obligations such as active reservations and queues media cleanup. Database deletion and object removal are separate operations, requiring monitoring and recovery. A deletion response does not prove that all external objects have already disappeared.
# CHAPTER FOUR SYSTEM IMPLEMENTATION
## 4.1 Implementation and Coding
### 4.1.1 Introduction
Screens, components, hooks, stores and services organise the client. Migrations express persistence and authority, and Edge Functions manage integrations. Administration has a separate build and test suite. This permits presentation changes without moving trust decisions into the browser.
### 4.1.2 Tools and Technologies
The main manifest declares Expo ~57.0.26, React 19.2.3, React Native 0.86.3, TypeScript ~6.0.3 and Supabase JavaScript ^2.108.2. These are declared versions or ranges, not guarantees about every deployed installation. React Navigation manages screens, Zustand holds state and i18next connects the translation catalogues.

Administration uses React and Vite. PostgreSQL is the shared persistence authority. The eight Edge Function directories are get-upload-url, finalize-upload, account-export, account-delete, storage-cleanup, health, report-client-error and admin-api. Shared helpers handle HTTP responses, bounded requests, storage signing and administrative validation.
### 4.1.3 Authentication and Account Management
Registration and sign-in use Supabase Auth. Registration can succeed without a session when confirmation is required; an empty session token must not mean logged in. Recovery uses configured return URLs and an active session before setting a new password.

Profiles persist separately from authentication identities. Account-scoped stores and logout handling prevent one account’s favourites or messages from appearing as another’s. Viewing history remains local to the device and separated by user; it is not a server-synchronised history.

Project records describe Resend as staging SMTP for authentication emails. This differs from a complete operational delivery service for reservation or message alerts. Stored notification preferences do not prove that push, email or SMS delivery is operational.
### 4.1.4 Property Discovery and Cartography
Search covers title, description, city and district, with price, room, property-type and amenity filters. Public discovery uses active listings and RWF. Stable ordering and range queries provide a default page size of forty; a separate query counts matches.

Map bounds constrain latitude and longitude. Apple Maps, Google Maps and MapLibre with TomTom serve iOS, Android and web respectively. Configuration and quotas are operational dependencies. A web-map test does not validate Android key restrictions or iOS device behaviour.

The district cache lasts five minutes and clears on account changes. Images are prepared before upload, with a maximum edge of 1920 pixels for public photographs and 2560 pixels for documents. The differing compression policies balance transfer size and document legibility.
### 4.1.5 Host Onboarding and Listing Management
Host applications record a legal name and document keys for review. Users cannot grant themselves verified status. Listings support creation, saving, review submission and archive. The recent four-step form and recap allow private unfinished drafts without an invented positive rent.

The host navigation has Today, Calendar, Listings, Messages and Menu tabs. Decisions and conversations use dedicated screens. Section-based editing lets a host update part of a listing and return to its summary. Form state and errors support recovery after partial operations.

Listing fields and photographs are saved sequentially. A failure can leave a partial draft. The interface reports the failure rather than unconditional success. A complete edit and its external uploads therefore should not be described as one atomic transaction.
### 4.1.6 Reservation Pricing and Calendar Operations
The quote sums daily calendar overrides or, when absent, the monthly rent divided by thirty. It returns price, currency, days and a separate deposit. For illustration only, a 300,000 RWF monthly rent without overrides gives a 10,000 RWF daily reference and 100,000 RWF for ten nights. These numbers explain the algorithm, not local market prices.

The server validates dates, party size, availability and applicable minimum stay. Creation recomputes the quote. A supplied expected total that no longer matches is rejected. A modified client cannot impose a lower price by changing the form.

Host lists distinguish requests, upcoming and current stays, arrivals, departures and history. Daily operations use Africa/Kigali dates. Occupancy counts the intersection of stays with a reporting period. Monetary indicators are booking values, not proof of money received.
### 4.1.7 Messaging and Notifications
Conversations are retrieved or created through a server function and have explicit participants. Message pagination uses creation time and UUID, with thirty messages per page. Messages are trimmed and limited to 5,000 characters before insertion, while database controls still apply.

Triggers maintain previews, unread counts and application notifications with message persistence. Read status changes through an authorised RPC. Stores follow the current account, and host screens preserve unsent draft text across relevant navigation. Frozen conversations reject new participant messages.
### 4.1.8 Reviews and Supporting Services
Verified reviews are tied to eligible completed stays. The server grants verification and rejects duplicates for the same stay. Host replies are separate records. Aggregated ratings remain subjective feedback rather than independent property certification.

Support uses tickets, messages, priority and assignment. Co-host invitations record permissions and require acceptance. Tests establish delegated calendar behaviour and reject unsupported permissions; stored fields must not be interpreted as proof of every possible delegated workflow.

Referral codes and entries track referrals, with server-controlled credits. These are not automatic cash payouts. Articles, courses, guides, FAQ and legal documents supply information, whose local accuracy and legal approval require separate editorial work.
### 4.1.9 Administration Interface
The roles are owner, moderator, support and editor. Administrative ownership differs from owning a rental property. Sensitive data actions require a verified AAL2 session after MFA. An AAL1 session check can report that another factor is needed, but does not grant operational access.

The interface covers eighteen resource categories: users, hosts, properties, bookings, tickets, reports, seven editorial categories and five operational categories. Lists contain at most twenty-five rows per page. Editors use private drafts and explicit publication; owners manage memberships, limits and audit records.

Publication rechecks completeness and host eligibility. Mutations require a reason where applicable, a current version and a stable request ID. The server protects the last active owner. Private document links expire in sixty seconds and are not public content.
### 4.1.10 Resilience and Configuration
Network policy uses fifteen-second read, thirty-second write and sixty-second upload deadlines. Reads can retry up to three times with bounded backoff. Mutations are not automatically retried like harmless reads. After an uncertain response, the result should be checked before repeating an action.

CI, diagnostics, limits and cleanup support provide an operational foundation. Uptime, latency distributions, recovery and long-term costs need deployment measurements. Source inspection and local tests cannot establish those production properties.
### 4.1.11 Screenshots of the Implemented System
These existing project captures illustrate development and acceptance work and may contain synthetic fixture records. They are not a newly measured production dataset. French labels reflect the selected interface language at capture time; this dissertation is written in English.
{{SCREENSHOTS}}
## 4.2 Testing
### 4.2.1 Testing Approach and Evidence Boundaries
The checkpoint is 3 November 2026. Application and administration tests, TypeScript checks and both SQL suites ran locally. SQL tests use isolated PGlite fixtures and state their external-service limitations.

The September administration record separately reports hosted API and concurrent PostgreSQL checks. The October host record reports browser tasks and responsive captures. These are historical evidence, not live hosted tests repeated at this checkpoint.
### 4.2.2 Unit and Regression Testing
{{TEST_RESULTS}}
The 220 application tests cover thirty-six files. Subjects include authentication, profiles, search, persistence, bookings, calendars, conversations, resilience, images, maps and compilation compatibility. Passing supports the assertions exercised, not every possible interaction.
### 4.2.3 Validation Testing
{{VALIDATION_TABLE}}
Validation belongs in the interface for usability and at the authority boundary for enforcement. A stale quote illustrates why: dates may remain valid while an override changes the price. The server rejects the old amount, and the interface explains how to obtain a new quote.
### 4.2.4 Integration and Security Testing
The fifty-eight business-security checks cover profile isolation, public projection, denied self-verification, server-derived prices, membership, review eligibility and deletion constraints. They also cover delegated calendar rights, consent, support identity and quotas.

The thirty-nine administration checks cover privileged-RPC denial, membership, versions, idempotency, suspension, publication, allowlists, restricted report context and atomic audit behaviour. Failure to insert an audit event rolls back the corresponding mutation and request record.

The isolated snapshot-restore check passed for fixture rows and profile RLS. It does not restore hosted Supabase or R2 objects. Hosted concurrency, authentication delivery and object transfers need separate verification.
### 4.2.5 Functional and System Testing
{{FUNCTIONAL_TABLE}}
The historical administration report records twenty-two hosted API checks and two real-connection concurrency scenarios. A concurrent photo edit returns a published listing to review; competing decisions produce one success and a stale-version refusal. These remain September results, not new November checks.

The host report records navigation, request approval, unfinished drafts, archive, calendar protection and draft-message preservation. It explicitly leaves phone keyboards, safe areas, gestures and native permissions for device testing. This distinction is retained.
### 4.2.6 Acceptance Testing Report
Formal acceptance with recruited tenants and hosts is not established by the evidence. No satisfaction percentage or accepted production release is reported. Appendix B proposes realistic tasks and consent procedures to collect that evidence.

A tenant should find a property, explain its rent period, contact the host and interpret a pending request. A host should create a draft and explain an approval or rejection. An operator should process synthetic review material without accessing unrelated private information.

Release acceptance should also cover Android and iPhone devices, recovery links, weak connectivity, accessibility, translations and hosted restoration. These gaps limit production claims without erasing the verified engineering work.
## 4.3 Discussion of Results
The results support a tested separation between client convenience and server authority. Consequential rules protect multiple interfaces: prices and transitions in SQL, visibility in policies and storage operations in authenticated functions. Administration expands operational coverage beyond earlier mobile-only summaries.

The largest uncertainty concerns use outside isolated tests. Several hosted systems require configuration and availability. Local suitability depends on accurate content, translation and comprehension. Further work should favour end-to-end and field evaluation over adding unvalidated operational promises.
# CONCLUSIONS AND RECOMMENDATIONS
## 5.1 Conclusion
LocaMap integrates geographical discovery, profiles, moderated publication, reservation requests, calendars, private communication and supporting host services for Gisenyi. A separate administration application supports controlled operational and editorial management.

The central contribution is their integration around server rules. Clients do not determine their privileges, prices or verification. Public presentation, private records and sensitive decisions use distinct access paths. This supports consistency across tenant, host and operator experiences.

The checkpoint produced 220 passing application tests, eight administration tests, 58 business-security checks and 39 administration-security checks, alongside TypeScript verification. These support the tested implementation, not market impact or production reliability. The application coordinates reservations without collecting payments.
## 5.2 Recommendations
Complete native-device and hosted acceptance testing, including recovery links, interrupted writes, map configuration and calendar consistency between accounts. Record environment, expected result, actual outcome and unresolved defects.

Validate local guides, four-language translations and legal operator details. Explain host-verification criteria and the meaning of approval to users. A published document should have substantive review rather than merely satisfy a technical form.

Exercise hosted database and object-storage recovery. Monitor cleanup, quotas, diagnostics and costs. Keep the isolated restore regression but do not substitute it for disaster recovery.

Conduct the user study proposed in the appendices. Measure correct outcomes alongside speed and satisfaction, and relate any improvement to an explicit baseline, sample and analysis.
## 5.3 Future Work
Payments require transaction, reconciliation, refund and dispute requirements and tests. Payout and referral fields should not become financial services without that design. External notifications need delivery tracking, consent, provider configuration and failure handling.

Other directions include geographical verification, measured search relevance, offline recovery and additional delegated host tasks. Expansion should follow evidence of usefulness and practical moderation capacity. Distinguish planned capabilities, implemented functions and verified services throughout.
# APPENDICES
## Appendix A Interview Guide
This is a proposed instrument for future evaluation. Explain voluntary participation, the intended use of responses and protection of identities. Do not collect passwords, identity documents or unnecessary contact information during a usability interview.

For tenants: describe your last accommodation search; identify information required before contact; discuss location, availability and rent-period difficulties; state preferred language and device; explain what makes a listing trustworthy.

For hosts: describe advertising and date tracking; explain overlapping enquiries; identify information needed before acceptance; discuss moderation and support expectations; describe assistance from other property managers.

After a task, ask what the participant believes happened: whether a pending request is confirmed, whether money was collected and what verification means. Record misunderstandings before explaining the correct behaviour.
## Appendix B Questionnaire and Acceptance Protocol
Record an anonymous participant code, role, language, device, session date and prior experience. Participation is voluntary. Explain that the software, not the participant, is being evaluated.

Task 1: find a property matching a stated budget and area. Task 2: identify monthly rent, deposit and location. Task 3: send an enquiry using a synthetic account. Task 4: request a period and identify its state. Task 5 for hosts: save a draft and decide a request. Task 6 for operators: review a synthetic dossier and explain access restrictions.

Record correct completion, assisted completion or non-completion; elapsed time; observed errors; and interpretation of the outcome. Do not combine categories into a success percentage without describing the rule used.

Use a five-point agreement scale for: I understood the price period; I could identify the location; I understood whether the stay was approved; I knew how to recover from an error; wording was clear; I completed the task without unnecessary assistance. Ask what should change first.

No responses or statistics are reported. Future analysis should disclose sample size, recruitment, missing responses and limitations.
## Appendix C Selected Source Code
These excerpts come from the inspected project and illustrate the client-server contract. Read them alongside SQL functions and policies, which retain responsibility for authorisation and integrity.
{{CODE_EXCERPTS}}
## Appendix D Database Inventory
The inventory identifies declared tables across seven migrations. Supporting tables document the project’s breadth. Source migrations and field names provide traceability without treating every stored concept as an operational feature. Later ALTER TABLE additions are identified separately.
{{SCHEMA_INVENTORY}}
## Appendix E Verification and Deployment Notes
The checkpoint commands are npm run typecheck; npm test -- --testTimeout=30000; npm --prefix admin run check; node supabase/tests/run-security.mjs; and node supabase/tests/admin-security.mjs. They produced Chapter Four’s results on 3 November 2026. Isolated SQL fixtures do not validate live external-service configuration.

For staging, apply migrations in order and follow current backend and native-release guides. Separate public client variables from server secrets, deploy the required functions, provision distinct public/private storage and configure exact authentication and administration origins. Never place service-role or private R2 credentials in a client bundle.

Development uses port 8097 for the main application and 8098 for administration. These are not production addresses. Hosting requires its own domain, authentication returns, operational owner and recovery procedures.

Maintain evidence for two-account rental tasks, third-account denials, native maps, translations, export, deletion, network interruptions and hosted recovery. Exclude credentials, identity images and unnecessary conversation content from test reports.
## Appendix F Source Traceability
{{TRACEABILITY_TABLE}}
# REFERENCES
Akerlof, G. A. (1970). The market for “lemons”: Quality uncertainty and the market mechanism. The Quarterly Journal of Economics, 84(3), 488–500. https://doi.org/10.2307/1879431

Davis, F. D. (1989). Perceived usefulness, perceived ease of use, and user acceptance of information technology. MIS Quarterly, 13(3), 319–340. https://doi.org/10.2307/249008

Hevner, A. R., March, S. T., Park, J., & Ram, S. (2004). Design science in information systems research. MIS Quarterly, 28(1), 75–105. https://doi.org/10.2307/25148625

Pavlou, P. A., & Gefen, D. (2004). Building effective online marketplaces with institution-based trust. Information Systems Research, 15(1), 37–59. https://doi.org/10.1287/isre.1040.0015

Resnick, P., Kuwabara, K., Zeckhauser, R., & Friedman, E. (2000). Reputation systems. Communications of the ACM, 43(12), 45–48. https://doi.org/10.1145/355112.355122

Rogers, E. M. (2003). Diffusion of innovations (5th ed.). Free Press.

Zervas, G., Proserpio, D., & Byers, J. W. (2017). The rise of the sharing economy: Estimating the impact of Airbnb on the hotel industry. Journal of Marketing Research, 54(5), 687–705. https://doi.org/10.1509/jmr.15.0204

Cloudflare. (n.d.). R2 documentation. https://developers.cloudflare.com/r2/

Expo. (n.d.). Expo documentation. https://docs.expo.dev/

MapLibre. (n.d.). MapLibre GL JS documentation. https://maplibre.org/maplibre-gl-js/docs/

PostgreSQL Global Development Group. (n.d.). PostgreSQL documentation. https://www.postgresql.org/docs/

React Native. (n.d.). React Native documentation. https://reactnative.dev/docs/getting-started

Supabase. (n.d.). Supabase documentation. https://supabase.com/docs

TomTom. (n.d.). Maps API documentation. https://developer.tomtom.com/

TypeScript. (n.d.). TypeScript documentation. https://www.typescriptlang.org/docs/

LocaMap Project. (2026a). Product specification, README and application source. Local repository inspected 3 November 2026.

LocaMap Project. (2026b). PostgreSQL migrations 001 through 007 and Edge Functions. Local repository inspected 3 November 2026.

LocaMap Project. (2026c). Administration API and acceptance report of 30 September 2026. docs/ADMIN-API.md and docs/ADMIN-RECETTE-2026-09-30.md.

LocaMap Project. (2026d). Host acceptance report of 1 October 2026. docs/HOST-EXPERIENCE-RECETTE-2026-10-01.md.

LocaMap Project. (2026e). Application, administration and SQL tests. Local verification on 3 November 2026: 220 application tests, eight administration tests, 58 business-security checks and 39 administration-security checks passed.

LocaMap Project. (2026f). Backend, native release, email and operations documentation. docs/BACKEND-DEPLOYMENT.md, docs/NATIVE-RELEASE.md, docs/EMAILS-RESEND.md and docs/EXPLOITATION.md.
