import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { getBreadcrumbSchema } from "../utils/schema";

/**
 * Visual breadcrumbs navigation with automatic BreadcrumbList JSON-LD insertion
 * @param {Array<{label: string, path?: string}>} items
 */
export default function Breadcrumbs({ items = [] }) {
  if (!items || items.length === 0) return null;

  const schemaItems = [
    { name: "Home", url: "/" },
    ...items.map(item => ({
      name: item.label,
      url: item.path || ""
    }))
  ];

  return (
    <>
      {/* Schema JSON-LD injection */}
      <script type="application/ld+json">
        {JSON.stringify(getBreadcrumbSchema(schemaItems))}
      </script>

      <nav aria-label="Breadcrumb" className="py-3 text-xs md:text-sm text-slate-500">
        <ol className="flex items-center flex-wrap gap-1.5 list-none p-0 m-0">
          <li className="inline-flex items-center">
            <Link
              to="/"
              id="breadcrumb-home"
              className="inline-flex items-center text-slate-600 hover:text-amber-700 transition-colors font-medium"
            >
              <Home className="w-3.5 h-3.5 mr-1 text-slate-400" />
              <span>Home</span>
            </Link>
          </li>

          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li key={index} className="inline-flex items-center">
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 mx-1 flex-shrink-0" />
                {isLast || !item.path ? (
                  <span className="text-slate-900 font-semibold truncate max-w-[200px] sm:max-w-[320px] md:max-w-none" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link
                    to={item.path}
                    className="text-slate-600 hover:text-amber-700 transition-colors font-medium"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
