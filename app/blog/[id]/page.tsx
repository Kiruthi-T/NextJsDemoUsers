import React from 'react'

interface PageProps {
  params: {
    id: string;
  };
}
const page = ({params}:PageProps) => {
    const {id}=params;
  return (
    <div>
      <h1>{id}</h1>
    </div>
  )
}

export default page
