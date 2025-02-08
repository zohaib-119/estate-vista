'use client'

import { useParams } from "next/navigation";


const PropertyPage = () => {
  const { id } = useParams();

  return (
    <div>Print id: {id}</div>
  )
}

export default PropertyPage