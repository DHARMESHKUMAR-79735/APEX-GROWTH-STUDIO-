# Kolvex Studio Security Specification (Phase 0)

## 1. Data Invariants
1. A `Review` document can **only** be created if its `reviewId` and `projectId` match an existing `/verifiedProjects/{projectId}` document whose `customerEmail` matches the authenticated, email-verified user's email (lowercased).
2. A `VerifiedProject` can have **at most one** `Review`: `/reviews/{projectId}` uses the `projectId` as its deterministic document ID, AND creation must atomically update `verifiedProjects/{projectId}.reviewSubmitted` from `false` to `true` via `getAfter(...)`.
3. Customers cannot self-approve reviews: on `create`, `status` MUST equal `'pending'` and `moderatedBy` MUST equal `''`.
4. Only verified administrators (`email_verified == true` with admin email `dharmeshkumar009567@gmail.com` or existing `/admins/{uid}` doc) can create/delete `VerifiedProject` records, approve/reject reviews, or delete reviews.
5. Public visitors and unverified users can **only** read/list `Review` documents where `status == 'approved'`.
6. No PII (`email`) is stored in `/reviews/{reviewId}`. All email addresses live solely in owner/admin-restricted `/users/{userId}` and `/verifiedProjects/{projectId}`.
7. Users cannot modify `admins/{uid}` or assign themselves `role`/`isAdmin` shadow fields on `/users/{userId}`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Review Creation**: Signed-out request attempts `POST /reviews/PRJ-01` → `PERMISSION_DENIED`.
2. **Non-Customer Review Creation**: Verified user `stranger@example.com` tries to review `PRJ-01` belonging to `real@client.com` → `PERMISSION_DENIED`.
3. **Self-Approved Review**: Genuine customer submits `status: "approved"` on create → `PERMISSION_DENIED`.
4. **Duplicate Review**: Genuine customer submits a second review for `PRJ-01` after `reviewSubmitted == true` → `PERMISSION_DENIED`.
5. **Non-Atomic Review Write**: Genuine customer creates `/reviews/PRJ-01` without atomically flipping `verifiedProjects/PRJ-01.reviewSubmitted` to `true` → `PERMISSION_DENIED`.
6. **Email Spoofing Attack**: Request has `email: "dharmeshkumar009567@gmail.com"` with `email_verified: false` attempting admin delete → `PERMISSION_DENIED`.
7. **Shadow Field Injection on User**: User creates `/users/{uid}` with extra field `isAdmin: true` → `PERMISSION_DENIED`.
8. **Shadow Field Injection on Review**: Customer creates `/reviews/PRJ-01` with extra field `verifiedBadge: true` → `PERMISSION_DENIED`.
9. **ID Poisoning**: Attacker writes `/reviews/<200-char-junk-id>` → `PERMISSION_DENIED`.
10. **Value Poisoning on Rating**: Customer submits `rating: 6` or `rating: "five"` or 5000-char feedback → `PERMISSION_DENIED`.
11. **Public Scraping of Pending Reviews**: Unauthenticated client executes `list /reviews` without `where('status', '==', 'approved')` → `PERMISSION_DENIED`.
12. **PII Leak Attempt**: Signed-in non-admin user attempts `get /users/{otherUid}` or `list /verifiedProjects` without matching `customerEmail` → `PERMISSION_DENIED`.
