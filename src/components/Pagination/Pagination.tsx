import ReactPaginate from 'react-paginate';
import s from './Pagination.module.scss';

interface PaginationProps {
  total: number;
  itemsPerPage: number;
  currentPage: number;
  onPageChange: (selected: number) => void;
}

const Pagination = ({ total, itemsPerPage, currentPage, onPageChange }: PaginationProps) => {
  const pageCount = Math.ceil(total / itemsPerPage);
  if (pageCount <= 1) return null;

  return (
    <div className={s.paginationWrapper}>
      <ReactPaginate
        previousLabel={"←"}
        nextLabel={"→"}
        pageCount={pageCount}
        onPageChange={(p) => onPageChange(p.selected)}
        containerClassName={s.pagination}
        pageClassName={s.pageItem}
        pageLinkClassName={s.pageLink}
        activeClassName={s.activePage}
        previousClassName={s.prevNext}
        nextClassName={s.prevNext}
        forcePage={currentPage}
      />
    </div>
  );
};

export default Pagination;