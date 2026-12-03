import React from "react";
import { useI18n } from "../../../hook/useI18n";
import { Pagination, PaginationItem, PaginationLink } from "reactstrap";
import { PageSizeSelector } from "../../../misc/table/PageSizeSelector";

interface SimplePaginationProps {
  page: number;
  setPage: (pageNo: number) => void;
  pageSize: number;
  itemCount?: number;
  totalItemCount?: number;
  className?: string;
  allowSizeChange?: boolean;
  setPageSize?: (pageSize: number) => void;
}

const SimplePagination: React.FC<SimplePaginationProps> = ({
  page,
  setPage,
  itemCount = 0,
  totalItemCount = -1,
  pageSize,
  className,
  allowSizeChange = false,
  setPageSize,
}) => {
  const { i18n } = useI18n();

  return (
    <>
      <Pagination
        aria-label="Last commented assets pagination"
        className={className}
      >
        <PaginationItem disabled={page === 0}>
          <PaginationLink
            first={true}
            onClick={() => setPage(0)}
            title={i18n("table.paging.first.tooltip")}
          />
        </PaginationItem>
        <PaginationItem disabled={page === 0}>
          <PaginationLink
            previous={true}
            onClick={() => setPage(page - 1)}
            title={i18n("table.paging.previous.tooltip")}
          />
        </PaginationItem>
        <PaginationItem active={true}>
          <PaginationLink disabled={true}>{page + 1}</PaginationLink>
        </PaginationItem>
        <PaginationItem
          disabled={
            itemCount < pageSize ||
            (totalItemCount >= 0 && totalItemCount < pageSize * page)
          }
        >
          <PaginationLink
            next={true}
            onClick={() => setPage(page + 1)}
            title={i18n("table.paging.next.tooltip")}
          />
        </PaginationItem>
      </Pagination>
      {allowSizeChange && (
        <PageSizeSelector pageSize={pageSize} onPageSizeSelect={setPageSize!} />
      )}
    </>
  );
};

export default SimplePagination;
