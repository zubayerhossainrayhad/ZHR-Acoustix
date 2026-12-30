import { useCallback, useEffect, useState } from 'react';
import { api } from './api.js';

const today = () => new Date().toLocaleDateString('en-CA');
export const status = (i) => (i.paid ? 'Paid' : i.due < today() ? 'Overdue' : 'Due');
export const owed = (list) => list.filter((i) => !i.paid).reduce((s, i) => s + i.total, 0);

export function useInvoices() {
  const [list, setList] = useState([]);
  const load = useCallback(
    () =>
      api('/invoices')
        .then(setList)
        .catch((e) => console.error(e)),
    [],
  );
  useEffect(() => {
    load();
  }, [load]);
  return [list, load];
}
export const createInvoice = (data, days) => {
  const due = new Date(Date.now() + days * 864e5).toLocaleDateString('en-CA');
  return api('/invoices', 'POST', { ...data, due });
};
export const markPaid = (id) => api(`/invoices/${id}/paid`, 'PUT');
