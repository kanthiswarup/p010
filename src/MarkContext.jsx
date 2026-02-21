import React, {createContext, useState} from 'react'
export const MarkContext = createContext();
export default function MarksProvider({ children }) {
  const [marks, setMarks] = useState([]);
  function addMarks(student) {
    setMarks([...marks, student]);
  }
  return (
    <MarkContext.Provider value={{ marks, addMarks }}>
      {children}
    </MarkContext.Provider>
  )
}