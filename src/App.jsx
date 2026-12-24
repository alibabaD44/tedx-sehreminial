import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Speakers from './pages/Speakers.jsx';
import About from './pages/About.jsx';
import Speaker from './pages/Speaker.jsx';

const PAGES = { home: Home, speakers: Speakers, about: About, speaker: Speaker };

export default function App({ page, slug }) {
  const Page = PAGES[page];
  return (
    <>
      <Header page={page} />
      <Page slug={slug} />
      <Footer />
    </>
  );
}
