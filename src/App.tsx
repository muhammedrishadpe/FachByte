// Seitenstruktur (Routen) und Start der App
import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { LANGUAGES, switchLanguage } from './i18n/translator';
import { ExamPage } from './pages/ExamPage';
import { ExamRun } from './pages/ExamRun';
import { FkPage } from './pages/FkPage';
import { HomePage } from './pages/HomePage';
import { LaterPage } from './pages/LaterPage';
import { LearnPage } from './pages/LearnPage';
import { LessonPage } from './pages/LessonPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { CalcDetailPage, CalcListPage } from './pages/CalcPage';
import { PlanPage } from './pages/PlanPage';
import { PracticePage } from './pages/PracticePage';
import { ProfilePage } from './pages/ProfilePage';
import { ReceivePage } from './pages/ReceivePage';
import { ConnectPage } from './pages/ConnectPage';
import { SessionPage } from './pages/SessionPage';
import { settingsOf } from './state/selectors';
import { useStore } from './state/store';
import { useUi } from './state/ui';
import { readLocal } from './state/persistence';
import { resumeSync } from './sync/sync';

/** Lernstand laden, dann nach Sprache und Prüfungsdatum fragen, falls noch nicht gesetzt */
async function start() {
  const hadState = readLocal() !== null;
  await useStore.getState().init();
  // Fehlt der Lernstand hier, erst vom anderen Gerät holen, dann nach fehlenden Angaben fragen
  const resumed = resumeSync(hadState);
  if (!hadState) await resumed;
  // Beim Empfang per QR-Link erst übertragen, Sprache und Datum kommen dann vom anderen Gerät
  if (/^#\/(s\/|empfangen|verbinden)/.test(location.hash)) return;
  const data = useStore.getState().data;
  const lang = (LANGUAGES as readonly string[]).includes(data.lang) ? data.lang : null;
  if (!lang) return useUi.getState().openDialog('language');
  if (lang !== 'de') void switchLanguage(lang);
  if (!settingsOf(data).date) useUi.getState().openDialog('settings');
}

export default function App() {
  const ready = useStore((s) => s.ready);
  useEffect(() => {
    void start();
  }, []);
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={ready ? <HomePage /> : <Loading />} />
          <Route path="lernen" element={<LearnPage />} />
          <Route path="lernen/:fk" element={<FkPage />} />
          <Route path="lernen/:fk/:lesson" element={<LessonPage />} />
          <Route path="ueben" element={<PracticePage />} />
          <Route path="ueben/sitzung" element={<SessionPage />} />
          <Route path="merkliste" element={<LaterPage />} />
          <Route path="pruefung" element={<ExamPage />} />
          <Route path="pruefung/:fk" element={<ExamRun />} />
          <Route path="rechnen" element={<CalcListPage />} />
          <Route path="rechnen/:id" element={<CalcDetailPage />} />
          <Route path="plan" element={<PlanPage />} />
          <Route path="profil" element={<ProfilePage />} />
          <Route path="datenschutz" element={<PrivacyPage />} />
          <Route path="s/:frame" element={<ReceivePage />} />
          <Route path="empfangen" element={<ReceivePage />} />
          <Route path="verbinden" element={<ConnectPage />} />
          <Route path="verbinden/:code" element={<ConnectPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

function Loading() {
  return (
    <section className="band">
      <p>Lade Lerninhalte …</p>
    </section>
  );
}
