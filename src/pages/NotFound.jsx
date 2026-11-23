import { Link } from "react-router-dom";
import { PageIntro } from "@/components/Blocks";

export default function NotFound() {
  return (
    <PageIntro
      title="This page doesn't exist"
      lead="The link may be old or mistyped. Try one of these instead."
    >
      <div className="mt-9 flex flex-wrap gap-3 pb-16">
        <Link to="/" className="btn btn-primary">
          Go to the home page
        </Link>
        <Link to="/brands" className="btn btn-secondary">
          See our brands
        </Link>
        <Link to="/contact" className="btn btn-secondary">
          Contact us
        </Link>
      </div>
    </PageIntro>
  );
}
