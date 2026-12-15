import { Link } from "@/i18n/navigation";
import { FiChevronsLeft, FiChevronsRight } from "react-icons/fi";

interface PaginationProps {
  pages: number;
  pageNumber: number;
  route: string;
}

const Pagination = ({ pages, pageNumber, route }: PaginationProps) => {
  if (pages <= 1) return null;

  const pagesArray = Array.from({ length: pages }, (_, i) => i + 1);
  const isPrevDisabled = pageNumber <= 1;
  const isNextDisabled = pageNumber >= pages;

  const arrowClass =
    "font-light text-2xl sm:text-4xl text-red-600 hover:text-red-700 p-1 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700";

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center gap-1 sm:gap-2 mt-7 max-w-full"
    >
      <Link
        href={`${route}?pageNumber=${pageNumber - 1}`}
        aria-label="Previous page"
        aria-disabled={isPrevDisabled}
        tabIndex={isPrevDisabled ? -1 : undefined}
        onClick={(e) => isPrevDisabled && e.preventDefault()}
        className={`${arrowClass} ${isPrevDisabled ? "cursor-not-allowed opacity-50" : ""}`}
      >
        <FiChevronsLeft aria-hidden="true" className="rtl:rotate-180" />
      </Link>

      {pagesArray.map((page) => {
        const isCurrent = pageNumber === page;
        return (
          <Link
            key={page}
            href={`${route}?pageNumber=${page}`}
            aria-label={`Page ${page}`}
            aria-current={isCurrent ? "page" : undefined}
            className={`btn-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${
              isCurrent ? "active-btn" : ""
            }`}
          >
            {page}
          </Link>
        );
      })}

      <Link
        href={`${route}?pageNumber=${pageNumber + 1}`}
        aria-label="Next page"
        aria-disabled={isNextDisabled}
        tabIndex={isNextDisabled ? -1 : undefined}
        onClick={(e) => isNextDisabled && e.preventDefault()}
        className={`${arrowClass} ${isNextDisabled ? "cursor-not-allowed opacity-50" : ""}`}
      >
        <FiChevronsRight aria-hidden="true" className="rtl:rotate-180" />
      </Link>
    </nav>
  );
};

export default Pagination;
