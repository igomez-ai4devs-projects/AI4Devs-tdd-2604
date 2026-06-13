# Epic: Candidate Registration

> As the recruiting team (LTI ATS), we want to register candidates with their full
> professional profile so we can manage them throughout the selection processes.

**Primary actor:** Recruiter.

---

## US-01 — Register candidate's basic data

**As a** recruiter
**I want** to register a candidate with their personal data
**so that** they are available in the selection system.

**Acceptance criteria:**
- **Given** a form with valid first name, last name and email, **when** I submit the registration, **then** the candidate is created and I receive `201 Created` with their data.
- **First name and last name** are mandatory: between 2 and 100 characters, letters only (accents and ñ allowed).
- **Email** is mandatory and must have a valid format.
- **Phone** is optional; if provided, it must follow the Spanish format (starts with 6, 7 or 9 and has 9 digits).
- **Address** is optional, with a maximum of 100 characters.
- **Given** an invalid field, **when** I submit the registration, **then** I receive `400` with a descriptive error message.

---

## US-02 — Prevent duplicate candidates by email

**As a** recruiter
**I want** to prevent two candidates from being registered with the same email
**so that** database integrity is preserved.

**Acceptance criteria:**
- **Given** an email that already exists, **when** I register another candidate with that email, **then** I receive `400` with the message "The email already exists in the database".
- The duplicate candidate is **not** persisted.

---

## US-03 — Add academic education during registration

**As a** recruiter
**I want** to register the candidate's academic education together with their registration
**so that** I can assess their educational background.

**Acceptance criteria:**
- I can add **one or several** education entries in the same registration operation.
- Each education entry requires **institution** (mandatory, max. 100), **title** (mandatory, max. 100) and **start date** in `YYYY-MM-DD` format.
- The **end date** is optional, but if provided it must be in `YYYY-MM-DD` format.
- The education entry is **linked to the created candidate**.
- **Given** an invalid education field, **then** I receive `400` and the candidate is not created.

---

## US-04 — Add work experience during registration

**As a** recruiter
**I want** to register the candidate's work experience together with their registration
**so that** I can evaluate their professional career.

**Acceptance criteria:**
- I can add **one or several** work experience entries in the same operation.
- Each work experience requires **company** (mandatory, max. 100), **position** (mandatory, max. 100) and **start date** (`YYYY-MM-DD`).
- The **description** is optional (max. 200 characters) and the **end date** is optional (`YYYY-MM-DD`).
- The work experience is **linked to the created candidate**.
- **Given** an invalid field, **then** I receive `400` and the candidate is not created.

---

## US-05 — Upload the candidate's CV

**As a** recruiter
**I want** to upload the candidate's résumé
**so that** I can attach it to their profile.

**Acceptance criteria:**
- **Given** a **PDF or DOCX** file up to **10 MB**, **when** I upload it to `POST /upload`, **then** I receive `200` with the file path (`filePath`) and type (`fileType`).
- **Given** a non-allowed format, **then** I receive `400` with the message "Invalid file type, only PDF and DOCX are allowed!".
- **Given** a file that exceeds 10 MB or an upload error, **then** I receive `500` with the error message.
- The returned `filePath` and `fileType` can be linked to the candidate during registration (US-06).

---

## US-06 — Link the CV to the candidate

**As a** recruiter
**I want** to link the uploaded CV to the candidate during registration
**so that** their profile is complete.

**Acceptance criteria:**
- During registration I can include a `cv` object with `filePath` and `fileType` (both valid strings).
- **Given** a `cv` without a valid `filePath` or `fileType`, **then** I receive `400` with "Invalid CV data".
- The CV is **linked to the created candidate**.

---

## US-07 — Clear system error handling

**As a** recruiter
**I want** to receive clear messages when something fails
**so that** I understand what to fix or whom to notify.

**Acceptance criteria:**
- **Given** a validation failure, **then** I receive `400` with the detail of the invalid field.
- **Given** that the database is unavailable, **then** I receive a message indicating that the connection to the database failed.
- **Given** an unexpected error, **then** I receive `500` ("Something broke!").
