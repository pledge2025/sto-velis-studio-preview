# Što veliš? Studio — public TEST preview

This repository is a test-only copy of the static application. No production configuration, private development documentation, database migrations, internal test suite or real responses belong here.
Use only the dedicated new Supabase test project and its public publishable key. Never enter secret/service-role keys or passwords into the workflow.
Pages publishing source: GitHub Actions. Trigger Studio preview (test only) manually on main.
The workflow installs the same pinned PDF.js version that passed preflight. It blocks the known production URL and requires a non-empty publishable test key.
The deployed browser code and publishable key are public. Use synthetic test data only.
