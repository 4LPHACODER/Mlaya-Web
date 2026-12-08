import React from 'react'
import { PreparedForm, issueFields } from '../forms/PreparedForm'

/** Issue report preparation (Help Center and /contact/report-issue). Uses the shared form engine. */
export function IssueReportBuilder() {
  return (
    <PreparedForm
      formName="Issue report"
      fields={issueFields}
      fileName="mlaya-issue-report.txt"
      privacyNote="Do not include passwords, authentication tokens, API keys, payment information, confidential resort records or unnecessary personal information."
    />
  )
}
