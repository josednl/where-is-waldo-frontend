const Footer = () => {
  return (
    <footer
      className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 text-center text-gray-600 dark:text-gray-400 py-6 mt-auto transition-colors"
      aria-label="Footer"
    >
      <p className="text-sm">
        © {new Date().getFullYear()} | Where&apos;s Waldo Game <br />
        <span className="text-xs text-gray-400 dark:text-gray-500">
          A Photo Tagging App
        </span>
      </p>
    </footer>
  );
};

export default Footer;
