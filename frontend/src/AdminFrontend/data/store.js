import { useEffect, useState } from 'react';
import { api } from '../../data/api.js';
export const today = (days = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('en-CA');
};
export const read = (key, start) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? start;
  } catch {
    return start;
  }
};
export function useLocal(key, start) {
  const [value, setValue] = useState(() => read(key, start));
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
  return [value, setValue];
}
// A list kept in the database. Every changed or new row is saved.
export function useRemote(path) {
  const [list, setList] = useState([]);
  useEffect(() => {
    api('/' + path)
      .then(setList)
      .catch((e) => console.error(e));
  }, [path]);
  const save = (next) => {
    next
      .filter(
        (row) => JSON.stringify(row) !== JSON.stringify(list.find((old) => old.id === row.id)),
      )
      .forEach((row) => api(`/${path}/${row.id}`, 'PUT', row).catch((e) => alert(e.message)));
    setList(next);
  };
  return [list, save];
}
