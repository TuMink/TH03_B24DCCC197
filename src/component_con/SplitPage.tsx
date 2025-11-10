const SplitPage = ({currentPage,totalPages,onPageChange,}: {currentPage: number; totalPages: number; onPageChange: (page: number) => void}) => {
   const prev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  }
  const next = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  }

  return (
    <div>
      <button
        onClick={prev}
        disabled={currentPage === 1}
      >
        Previous
      </button>
      <span>
        Trang {currentPage} / {totalPages}
      </span>
      <button
        onClick={next}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
}
export default SplitPage;