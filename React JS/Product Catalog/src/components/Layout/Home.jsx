
import Header from './Header';
import Footer from './Footer';

const Home = ({children}) => {
  return (
    <>
      <div className="p-3">
        <Header />
        {children}
        <Footer />
      </div>
    </>
  );
}

export default Home
