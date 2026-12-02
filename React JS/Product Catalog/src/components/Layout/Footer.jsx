const currentYear = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-4 text-center text-sm text-gray-600 sm:px-6">
        Product Catalog &copy; {currentYear}
      </div>
    </footer>
  );
};

export default Footer;
