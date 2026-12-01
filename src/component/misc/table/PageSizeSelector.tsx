import React, { ChangeEvent } from "react";
import { useI18n } from "../../hook/useI18n";
import Select from "../Select";
import Constants from "../../../util/Constants";
import { PAGE_SIZES } from "./Pagination";
import BrowserStorage from "../../../util/BrowserStorage";

export const PageSizeSelector: React.FC<{
  pageSize: number;
  onPageSizeSelect: (size: number) => void;
}> = ({ pageSize, onPageSizeSelect }) => {
  const { i18n, formatMessage } = useI18n();
  const handlePageSizeSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    BrowserStorage.set(Constants.STORAGE_TABLE_PAGE_SIZE_KEY, value);
    onPageSizeSelect(Number(value));
  };

  return (
    <div className="page-size-select">
      <Select value={pageSize.toString()} onChange={handlePageSizeSelect}>
        {PAGE_SIZES.map((s) => (
          <option key={s} value={s}>
            {formatMessage("table.paging.pageSize.select", { pageSize: s })}
          </option>
        ))}
        <option key={Constants.MAX_PAGE_SIZE} value={Constants.MAX_PAGE_SIZE}>
          {i18n("table.paging.pageSize.select.all")}
        </option>
      </Select>
    </div>
  );
};
