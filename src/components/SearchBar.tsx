import React from "react";
import Input from "./Input";
import Button from "../Button";

interface SearchBarProps {
  searchKey: string;
  onSearchChange: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchKey, onSearchChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(e.target.value);
  };

  return (
    <div className="flex rounded-md bg-white w-fit shadow shadow-gray-400 border-1 border-gray-400">
      <Input
        name="keyWord"
        type="text"
        value={searchKey}
        onChange={handleChange}
        className="px-2 py-1 rounded-l-md outline-0 max-w-[400px] min-w-full"
      />
      <Button label={"Search Products"} className="bg-blue-500 rounded-r-md px-1" />
    </div>
  );
};

export default SearchBar;
