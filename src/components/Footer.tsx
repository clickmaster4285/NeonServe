const Footer = () => {
  return (
    <footer className="border-t border-border py-10 px-4 text-center section-darker">
      <div className="max-w-7xl mx-auto">
        <a href="#" className="font-display text-xl font-bold tracking-wider inline-block mb-4">
          <span className="neon-text">CLICK</span>
          <span className="text-foreground">MASTERS</span>
        </a>
        <p className="text-sm text-muted-foreground font-body">
          © {new Date().getFullYear()} Clickmasters. All rights reserved. Built with 💜 in Pakistan.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
