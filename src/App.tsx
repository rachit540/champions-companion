import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { PageLayout } from './components/layout/PageLayout';
import { DashboardPage } from './pages/DashboardPage';
import { PokedexPage } from './pages/PokedexPage';
import { TeamBuilderPage } from './pages/TeamBuilderPage';
import { BattleTimePage } from './pages/BattleTimePage';
import { TypeChartPage } from './pages/TypeChartPage';
import { StatsPage } from './pages/StatsPage';

/** Page transition animation variants */
const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

const pageTransition = {
  duration: 0.25,
  ease: 'easeInOut' as const,
};

/** Animated route wrapper */
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={pageTransition}
      >
        <Routes location={location}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/pokedex" element={<PokedexPage />} />
          <Route path="/team-builder" element={<TeamBuilderPage />} />
          <Route path="/battle-time" element={<BattleTimePage />} />
          <Route path="/type-chart" element={<TypeChartPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="*" element={<DashboardPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <PageLayout>
        <AnimatedRoutes />
      </PageLayout>
    </Router>
  );
}

export default App;
