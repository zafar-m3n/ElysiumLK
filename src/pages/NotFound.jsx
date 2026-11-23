import { Link } from "react-router-dom";
import { PageOpening } from "@/components/Blocks";

export default function NotFound() {
  return (
    <div className="pb-24">
      <PageOpening title="This page doesn't exist" lead="The link may be old or mistyped. Try one of these instead.">
        <Link to="/" className="btn btn-primary">
          Go to the home page
        </Link>
        <Link to="/#brands" className="btn btn-secondary">
          Our brands
        </Link>
        <Link to="/contact" className="btn btn-secondary">
          Contact us
        </Link>
      </PageOpening>
    </div>
  );
}
