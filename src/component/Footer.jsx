function Footer() {
  return (
    <footer className="border-t px-4 py-4 text-sm text-muted-foreground sm:px-6">
      &copy; {new Date().getFullYear()} Smart Task Manager
    </footer>
  );
}

export default Footer;
