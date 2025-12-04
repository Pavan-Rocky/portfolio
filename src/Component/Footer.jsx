export const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-secondary/80 border-t border-border text-center text-muted-foreground">
      <p className="text-lg">
        &copy; {new Date().getFullYear()} Pavan Kumar PC. All rights reserved.
      </p>
    </footer>
  );
};
