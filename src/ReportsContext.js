import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system/legacy';
import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = '@akilli-kampus/reports';
const ReportsContext = createContext(null);

export function ReportsProvider({ children }) {
  const [reports, setReports] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => setReports(value ? JSON.parse(value) : []))
      .catch(() => setReports([]))
      .finally(() => setLoaded(true));
  }, []);

  async function save(nextReports) {
    setReports(nextReports);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextReports));
  }

  async function addReport(report) {
    const id = `${Date.now()}`;
    const extension = report.photoUri?.split('.').pop()?.split('?')[0] || 'jpg';
    const destination = `${FileSystem.documentDirectory}report-${id}.${extension}`;
    await FileSystem.copyAsync({ from: report.photoUri, to: destination });
    const item = { ...report, id, photoUri: destination, createdAt: new Date().toISOString(), status: 'Beklemede' };
    await save([item, ...reports]);
    return item;
  }

  async function updateReport(id, changes) {
    await save(reports.map((report) => report.id === id ? { ...report, ...changes } : report));
  }

  async function deleteReport(id) {
    const report = reports.find((item) => item.id === id);
    if (report?.photoUri?.startsWith(FileSystem.documentDirectory)) {
      await FileSystem.deleteAsync(report.photoUri, { idempotent: true }).catch(() => {});
    }
    await save(reports.filter((item) => item.id !== id));
  }

  return (
    <ReportsContext.Provider value={{ reports, loaded, addReport, updateReport, deleteReport }}>
      {children}
    </ReportsContext.Provider>
  );
}

export function useReports() {
  const value = useContext(ReportsContext);
  if (!value) throw new Error('useReports, ReportsProvider içinde kullanılmalıdır.');
  return value;
}
