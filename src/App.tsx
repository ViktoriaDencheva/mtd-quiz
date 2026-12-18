import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.tsx'
import RequireAuth from './components/RequireAuth.tsx'
import AchievementsPage from './pages/AchievementsPage.tsx'
import HomePage from './pages/HomePage.tsx'
import LeaderboardPage from './pages/LeaderboardPage.tsx'
import LoginPage from './pages/LoginPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import RegisterPage from './pages/RegisterPage.tsx'
import AvatarPage from './pages/AvatarPage.tsx'
import QuizDetailsPage from './pages/QuizDetailsPage.tsx'
import QuestionPage from './pages/QuestionPage.tsx'
import FeedbackPage from './pages/FeedbackPage.tsx'
import ResultPage from './pages/ResultPage.tsx'
import WelcomePage from './pages/WelcomePage.tsx'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route element={<Layout />}>
        <Route path="/" element={<WelcomePage />} />
        <Route element={<RequireAuth />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/avatar" element={<AvatarPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/quiz/:id" element={<QuizDetailsPage />} />
        <Route path="/question/:id" element={<QuestionPage />} />
        <Route path="/feedback/:id" element={<FeedbackPage />} />
        <Route path="/result/:id" element={<ResultPage />} />
      </Route>  
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}