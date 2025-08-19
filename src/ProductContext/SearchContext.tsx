import React, { createContext, useState } from "react";

interface ContextProp{
    // value: string;
    searchKey:string;
}
const searchContext = createContext<ContextProp | undefined>(undefined)


const SearchProvider = () => {
  const [searchKey, setSearchKey] = useState<string>("hello");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSearchKey(value);
  };



return <searchContext.Provider value={{searchKey}}>

</searchContext.Provider>
};

export default SearchProvider;
