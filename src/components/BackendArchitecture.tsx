import { Fragment } from 'react'
import { ArrowRight } from 'lucide-react'

const flows = [
  { label: 'API requests', steps: ['Web and mobile clients', 'REST API', 'Shared and tenant PostgreSQL'] },
  { label: 'Background jobs', steps: ['REST API or scheduler', 'Named job queues', 'Queue workers'] },
  { label: 'Device events', steps: ['Access and parking providers', 'Transaction poller', 'Tenant PostgreSQL'] },
]

const design = [
  {
    title: 'Application structure',
    text: 'PHP 8.4 and Laravel 12 power a modular monolith. Feature-specific controllers handle requests, Form Requests validate input, services coordinate workflows and Eloquent models handle persistence. Swagger documents the REST API.',
  },
  {
    title: 'Multi-tenancy',
    text: 'A shared PostgreSQL database stores routing metadata. The backend resolves the connection from the company ID and attaches models to that connection. Reports also apply company-level filters within the selected database.',
  },
  {
    title: 'Background processing',
    text: 'Named queues handle reports, notifications, imports and integration syncs. The scheduler dispatches tenant jobs such as visitor auto-checkout and reminders.',
  },
  {
    title: 'Integrations and access',
    text: 'Laravel Passport authenticates API clients, and middleware checks profiles and roles. Amazon S3 stores attachments, Fiuu handles payment flows, and adapters connect access and parking providers. Sentry and Elasticsearch support monitoring and logging.',
  },
  {
    title: 'Deployment',
    text: 'Docker Compose defines the local runtime. GitHub Actions builds separate API, worker and transaction-poller images, pushes them to Amazon ECR and updates Helm values for Amazon EKS.',
  },
]

const workflows = [
  {
    title: 'Asynchronous report generation',
    text: 'The API validates the request, creates a company-scoped report record and queues a job. A worker generates the PDF or Excel file, uploads it to Amazon S3 and records completion or failure so the user can check the report status.',
  },
  {
    title: 'Access and parking event ingestion',
    text: 'A dedicated poller fetches provider events, keeps a Redis checkpoint for each company and provider, and writes activity to the selected tenant database. Supported parking events can also trigger visitor check-in or checkout.',
  },
  {
    title: 'Payment verification and reconciliation',
    text: 'The e-billing module verifies Fiuu notifications and follows up on pending payments through scheduled verification and reconciliation.',
  },
]

export default function BackendArchitecture() {
  return (
    <section className="project-architecture" id="pm-v2-architecture" aria-labelledby="pm-v2-heading">
      <h4 id="pm-v2-heading">PM v2 backend architecture</h4>
      <p>
        PM v2 is the multi-tenant property management backend behind resident services and property
        operations, including visitor access, facility bookings, billing and maintenance.
        One Laravel codebase runs the REST API, scheduler, queue workers and event poller as separate
        processes, keeping report generation and provider syncs outside interactive requests.
      </p>

      <figure className="backend-diagram">
        <figcaption>How the system fits together</figcaption>
        <dl className="backend-flows">
          {flows.map(({ label, steps }) => (
            <div className="backend-flow" key={label}>
              <dt>{label}</dt>
              <dd>
                {steps.map((step, index) => (
                  <Fragment key={step}>
                    {index > 0 && <ArrowRight size={16} aria-hidden="true" />}
                    <span>{step}</span>
                  </Fragment>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <p>
          The API uses Redis, and the poller uses Redis to store checkpoints. Workers use PostgreSQL
          for application records, Amazon S3 for files, and email and push services for notifications.
        </p>
      </figure>

      <details className="backend-details">
        <summary>System design and example workflows</summary>
        <dl className="backend-design">
          {design.map(({ title, text }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <h5>Example workflows</h5>
        <ul className="backend-workflows">
          {workflows.map(({ title, text }) => (
            <li key={title}>
              <strong>{title}</strong>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </details>
    </section>
  )
}
