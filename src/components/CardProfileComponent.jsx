import { Card } from "flowbite-react";
import { GiCrown } from "react-icons/gi";
import { MdDateRange } from "react-icons/md";
import { SiGooglemaps } from "react-icons/si";

export function CardProfileComponent({ item }) {
  return (
    <Card className="w-full">
        <span className="w-20 justify-end align text-center rounded-lg border border-green-500 text-sm text-green-500 px-2 py-1 mb-3">. Online</span>
      <div className="flex flex-col items-center pb-10">
        <img
          alt="Bonnie image"
          height="96"
          src={item.avatar}
          width="96"
          className="mb-3 rounded-full shadow-lg"
        />
        <h5 className="mb-1 text-xl font-medium text-gray-900 dark:text-white">{item.name}</h5>
        <span className="text-sm text-gray-500 dark:text-gray-400">{item.email}</span>
        <hr className="w-full my-3 border-gray-200 dark:border-gray-700" />
        <div className="flex items-center">
          <span className="text-sm text-gray-500 dark:text-gray-400 me-2"><GiCrown /></span>
          <span className="text-sm text-gray-500 dark:text-gray-400">Role : {item.role}</span>
        </div>
        <div className="flex items-center mt-1">
            <span className="text-sm text-gray-500 dark:text-gray-400 me-2 "><SiGooglemaps /></span>
            <span className="text-sm text-gray-500 dark:text-gray-400">Location: Japan</span>
        </div>
        <div className="flex items-center mt-1">
            <span className="text-sm text-gray-500 dark:text-gray-400 me-2 "><MdDateRange /></span>
            <span className="text-sm text-gray-500 dark:text-gray-400">Member since 2079</span>
        </div>
        <div className="flex items-center mt-1">
            <span className="text-sm text-gray-500 dark:text-gray-400 ms-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, alias distinctio? Non, ipsum? Maiores, sint consequuntur assumenda non possimus enim velit, repellat, illum ipsum expedita et voluptate praesentium ut omnis?</span>
        </div>
      </div>
    </Card>
  );
}