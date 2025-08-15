import React from 'react'

export default function Page({params}: {params: {reviewId: string}}) {

  const { reviewId } = params;

  return (
    <div>
      <h1 className='text-center text-2xl font-bold my-4'>REVIEW ID : {reviewId}</h1>
      
    </div>
  )
}