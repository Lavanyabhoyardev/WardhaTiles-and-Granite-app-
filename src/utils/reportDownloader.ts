import { ComplaintRecord } from '../types';

/**
 * Downloads a formatted PDF / text document of a complaint and its action report.
 */
export const downloadComplaintReportPDF = (cmp: ComplaintRecord) => {
  const content = `=====================================================================
WARDHA TILES & GRANITE CONTRACTORS ASSOCIATION (WTGCA)
OFFICIAL COMPLAINT & DISPUTE ACTION REPORT
=====================================================================

TICKET NUMBER    : ${cmp.ticketNo}
DATE FILED       : ${cmp.date}
CURRENT STATUS   : ${cmp.status.toUpperCase()}

---------------------------------------------------------------------
1. CUSTOMER INFORMATION
---------------------------------------------------------------------
Customer Name    : ${cmp.customerName}
Customer Phone   : ${cmp.customerPhone || '+91 98765 43210'}
District         : Wardha, Maharashtra

---------------------------------------------------------------------
2. CONTRACTOR DETAILS
---------------------------------------------------------------------
Contractor Name  : ${cmp.contractorName}

---------------------------------------------------------------------
3. DISPUTE / COMPLAINT DETAILS
---------------------------------------------------------------------
Issue Category   : ${cmp.issueType}
Description      : ${cmp.description}

---------------------------------------------------------------------
4. WTGCA DISPUTE COMMITTEE ACTION REPORT & RESOLUTION
---------------------------------------------------------------------
Action Date      : ${cmp.actionReportDate || cmp.date}
Action Details   : 
${cmp.actionReport || 'Official investigation in progress by WTGCA Dispute Cell. Pending final committee sign-off.'}

---------------------------------------------------------------------
Seal & Signoff   : WTGCA Technical Oversight Cell (Secretariat, Wardha)
=====================================================================
Generated On     : ${new Date().toLocaleString()}
`;

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `WTGCA_Complaint_Report_${cmp.ticketNo}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
