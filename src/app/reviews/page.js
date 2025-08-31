import React from "react";

export const metadata = {
  title: "Fat burgers | Reviews",
  description: "Best fat burgers in town 🍔",
};

const Reviews = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/comments");
  const reviews = await res.json();

  return (
    <div>
      {/* Отзывы клиентов */}
      <h1>Clients reviews</h1>
      <div className={'reviews'}>
        {!!reviews.length && reviews.slice(0, 20).map((res) => {
          return (
            <div key={res.id} className={'review'}>
              {res.id}{' '}
              {`${res.body.slice(0, 90)}...`}
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default Reviews;
