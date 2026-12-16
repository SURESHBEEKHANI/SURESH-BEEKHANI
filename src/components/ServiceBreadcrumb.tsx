import { Link, useLocation } from 'react-router-dom';

type ServiceBreadcrumbProps = {
  label: string;
};

const ServiceBreadcrumb = ({ label }: ServiceBreadcrumbProps) => {
  const { pathname } = useLocation();

  return (
    <nav aria-label="Breadcrumbs" className="service-breadcrumb mb-6">
      <ol className="flex flex-wrap items-center text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
        <li>
          <Link
            to="/"
            className="transition-colors hover:text-white/75 hover:underline focus-visible:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6FF00]"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to={pathname}
            aria-current="page"
            className="font-semibold text-white/75 transition-colors hover:text-[#B6FF00] hover:underline focus-visible:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6FF00]"
          >
            {label}
          </Link>
        </li>
      </ol>
    </nav>
  );
};

export default ServiceBreadcrumb;
