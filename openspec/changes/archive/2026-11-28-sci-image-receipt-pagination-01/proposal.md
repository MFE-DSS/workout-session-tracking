# SCI-IMAGE-RECEIPT-PAGINATION-01
## Why
The existing image receipt refuses a legitimate 66,278-byte GitHub check-runs response at the unchanged 65,536-byte ceiling. The exact image is already built, not yet acquired.
## What Changes
Only image_receipts.py and its test: complete bounded pagination, two independent scans compared by ID, original required-check predicate unchanged.
## Non-goals
No image build, SCI, runtime, workflow, source, mobile, QA activation or release changes.
