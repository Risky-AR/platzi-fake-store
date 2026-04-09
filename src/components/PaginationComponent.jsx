
import { Pagination } from "flowbite-react";
export default function PaginationComponent({currentPage, onPageChange}) {
   return (
    <div className="flex overflow-x-auto sm:justify-center">
      {/* totalPages bisa dihardcode sementara atau diganti dengan nilai dinamis dari props jika tersedia */}
      <Pagination currentPage={currentPage} totalPages={100} onPageChange={onPageChange} />
    </div>
  );
}