
import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageLayout from './components/PageLayout';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <PageLayout>
        <AppRoutes />
      </PageLayout>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
