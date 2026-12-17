import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Logo } from "@/components/brand/Logo";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6">
      <Logo />
      <h1 className="mt-10 font-display text-5xl font-bold">404</h1>
      <p className="mt-2 text-muted-foreground">We couldn’t find that page.</p>
      <Link to="/" className="mt-4 inline-flex min-h-11 items-center px-2 font-semibold text-primary underline-offset-4 hover:underline">
        Back to your meals
      </Link>
    </div>
  );
};

export default NotFound;
