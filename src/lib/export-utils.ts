
import { ClientLead } from './types';

export function exportLeadsToCSV(leads: ClientLead[], filename: string) {
  const headers = [
    'Date',
    'Employee Name',
    'Client Name',
    'Phone Number',
    'Requirement',
    'Budget',
    'Source',
    'Project',
    'Remarks',
    'Attended By',
    'Status'
  ];

  const rows = leads.map(lead => [
    lead.visitDate,
    lead.createdByName,
    lead.clientName,
    lead.phone,
    lead.requirement,
    lead.budget,
    lead.source,
    lead.project,
    lead.remarks.replace(/\n/g, ' '),
    lead.attendedBy.join(', '),
    lead.status
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
