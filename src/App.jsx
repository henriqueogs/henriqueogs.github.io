import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ListPage from './pages/List';
import RegisterPage from './pages/Register';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<ListPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>
    </Routes>
  );
}

export default App;
